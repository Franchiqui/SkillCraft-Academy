'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface LocalStorageOptions<T> {
  serializer?: (value: T) => string;
  deserializer?: (value: string) => T;
  onError?: (error: Error) => void;
}

type SetStateAction<T> = T | ((prevState: T) => T);

const defaultSerializer = <T,>(value: T): string => {
  try {
    return JSON.stringify(value);
  } catch (error) {
    throw new Error('Failed to serialize value');
  }
};

const defaultDeserializer = <T,>(value: string): T => {
  try {
    return JSON.parse(value);
  } catch (error) {
    throw new Error('Failed to deserialize value');
  }
};

const isBrowser = typeof window !== 'undefined';

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: LocalStorageOptions<T> = {}
) {
  const {
    serializer = defaultSerializer,
    deserializer = defaultDeserializer,
    onError,
  } = options;

  const [storedValue, setStoredValue] = useState<T>(() => {
    if (!isBrowser) return initialValue;

    try {
      const item = window.localStorage.getItem(key);
      return item ? deserializer(item) : initialValue;
    } catch (error) {
      onError?.(error as Error);
      return initialValue;
    }
  });

  const keyRef = useRef(key);
  const initialValueRef = useRef(initialValue);

  const setValue = useCallback((value: SetStateAction<T>) => {
    if (!isBrowser) return;

    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, serializer(valueToStore));
    } catch (error) {
      onError?.(error as Error);
    }
  }, [key, serializer, storedValue, onError]);

  const removeValue = useCallback(() => {
    if (!isBrowser) return;

    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValueRef.current);
    } catch (error) {
      onError?.(error as Error);
    }
  }, [key, onError]);

  useEffect(() => {
    if (key !== keyRef.current) {
      keyRef.current = key;
      try {
        const item = window.localStorage.getItem(key);
        setStoredValue(item ? deserializer(item) : initialValueRef.current);
      } catch (error) {
        onError?.(error as Error);
      }
    }
  }, [key, deserializer, onError]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === key && event.newValue !== event.oldValue) {
        try {
          const newValue = event.newValue ? deserializer(event.newValue) : initialValueRef.current;
          setStoredValue(newValue);
        } catch (error) {
          onError?.(error as Error);
        }
      }
    };

    if (isBrowser) {
      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
    }
  }, [key, deserializer, onError]);

  const clearAll = useCallback(() => {
    if (!isBrowser) return;

    try {
      window.localStorage.clear();
      setStoredValue(initialValueRef.current);
    } catch (error) {
      onError?.(error as Error);
    }
  }, [onError]);

  return [storedValue, setValue, removeValue, clearAll] as const;
}

type ExpiringValue<T> = { value: T; expiry: number };

export function useLocalStorageWithExpiry<T>(
  key: string,
  initialValue: T,
  ttl: number,
  options: LocalStorageOptions<ExpiringValue<T>> = {}
) {
  const {
    serializer = defaultSerializer<ExpiringValue<T>>,
    deserializer = defaultDeserializer<ExpiringValue<T>>,
    onError,
  } = options;

  const [storedValue, setStoredValue] = useState<T>(() => {
    if (!isBrowser) return initialValue;

    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;

      const { value, expiry } = deserializer(item) as { value: T; expiry: number };
      if (Date.now() > expiry) {
        window.localStorage.removeItem(key);
        return initialValue;
      }
      return value;
    } catch (error) {
      onError?.(error as Error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: SetStateAction<T>) => {
    if (!isBrowser) return;

    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      const item = {
        value: valueToStore,
        expiry: Date.now() + ttl,
      };
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, serializer(item));
    } catch (error) {
      onError?.(error as Error);
    }
  }, [key, ttl, serializer, storedValue, onError]);

  const removeValue = useCallback(() => {
    if (!isBrowser) return;

    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      onError?.(error as Error);
    }
  }, [key, onError]);

  return [storedValue, setValue, removeValue] as const;
}

export function createLocalStorageHook<T>(defaultOptions: LocalStorageOptions<T> = {}) {
  return (key: string, initialValue: T, options?: LocalStorageOptions<T>) =>
    useLocalStorage(key, initialValue, { ...defaultOptions, ...options });
}