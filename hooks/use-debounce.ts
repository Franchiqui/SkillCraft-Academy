import { useState, useEffect, useRef, useCallback } from 'react';

interface UseDebounceOptions {
  delay?: number;
  leading?: boolean;
  trailing?: boolean;
  maxWait?: number;
}

export function useDebounce<T>(
  value: T,
  options: UseDebounceOptions = {}
): [T, () => void, () => void] {
  const {
    delay = 500,
    leading = false,
    trailing = true,
    maxWait,
  } = options;

  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const maxWaitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastCallTimeRef = useRef<number | null>(null);
  const isLeadingCallRef = useRef(false);
  const shouldTrailingCallRef = useRef(false);
  const valueRef = useRef(value);

  const clearTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (maxWaitTimeoutRef.current) {
      clearTimeout(maxWaitTimeoutRef.current);
      maxWaitTimeoutRef.current = null;
    }
  }, []);

  const cancel = useCallback(() => {
    clearTimeouts();
    lastCallTimeRef.current = null;
    isLeadingCallRef.current = false;
    shouldTrailingCallRef.current = false;
  }, [clearTimeouts]);

  const flush = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setDebouncedValue(valueRef.current);
    lastCallTimeRef.current = null;
    shouldTrailingCallRef.current = false;
  }, []);

  useEffect(() => {
    valueRef.current = value;

    const now = Date.now();
    const isFirstCall = lastCallTimeRef.current === null;
    const timeSinceLastCall = isFirstCall ? 0 : now - (lastCallTimeRef.current || 0);

    if (isFirstCall && leading) {
      setDebouncedValue(value);
      isLeadingCallRef.current = true;
    } else {
      isLeadingCallRef.current = false;
    }

    if (maxWait && !maxWaitTimeoutRef.current && !isFirstCall) {
      maxWaitTimeoutRef.current = setTimeout(() => {
        setDebouncedValue(valueRef.current);
        maxWaitTimeoutRef.current = null;
        lastCallTimeRef.current = null;
        shouldTrailingCallRef.current = false;
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      }, maxWait);
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (trailing && (timeSinceLastCall >= delay || isFirstCall)) {
      timeoutRef.current = setTimeout(() => {
        if (!isLeadingCallRef.current || shouldTrailingCallRef.current) {
          setDebouncedValue(valueRef.current);
        }
        timeoutRef.current = null;
        lastCallTimeRef.current = null;
        shouldTrailingCallRef.current = false;
        if (maxWaitTimeoutRef.current) {
          clearTimeout(maxWaitTimeoutRef.current);
          maxWaitTimeoutRef.current = null;
        }
      }, delay);
    }

    lastCallTimeRef.current = now;
    shouldTrailingCallRef.current = true;

    return () => {
      if (timeoutRef.current && !shouldTrailingCallRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay, leading, trailing, maxWait]);

  useEffect(() => {
    return () => {
      clearTimeouts();
    };
  }, [clearTimeouts]);

  return [debouncedValue, cancel, flush];
}

export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  options: UseDebounceOptions = {}
): [T, () => void, () => void] {
  const {
    delay = 500,
    leading = false,
    trailing = true,
    maxWait,
  } = options;

  const callbackRef = useRef(callback);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const maxWaitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastCallTimeRef = useRef<number | null>(null);
  const lastArgsRef = useRef<any[] | null>(null);
  const isLeadingCallRef = useRef(false);
  const shouldTrailingCallRef = useRef(false);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const clearTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (maxWaitTimeoutRef.current) {
      clearTimeout(maxWaitTimeoutRef.current);
      maxWaitTimeoutRef.current = null;
    }
  }, []);

  const cancel = useCallback(() => {
    clearTimeouts();
    lastCallTimeRef.current = null;
    lastArgsRef.current = null;
    isLeadingCallRef.current = false;
    shouldTrailingCallRef.current = false;
  }, [clearTimeouts]);

  const flush = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (lastArgsRef.current) {
      callbackRef.current(...lastArgsRef.current);
      lastArgsRef.current = null;
    }
    lastCallTimeRef.current = null;
    shouldTrailingCallRef.current = false;
    if (maxWaitTimeoutRef.current) {
      clearTimeout(maxWaitTimeoutRef.current);
      maxWaitTimeoutRef.current = null;
    }
  }, []);

  const debouncedCallback = useCallback((...args: any[]) => {
    lastArgsRef.current = args;

    const now = Date.now();
    const isFirstCall = lastCallTimeRef.current === null;
    const timeSinceLastCall = isFirstCall ? 0 : now - (lastCallTimeRef.current || 0);

    if (isFirstCall && leading) {
      callbackRef.current(...args);
      isLeadingCallRef.current = true;
    } else {
      isLeadingCallRef.current = false;
    }

    if (maxWait && !maxWaitTimeoutRef.current && !isFirstCall) {
      maxWaitTimeoutRef.current = setTimeout(() => {
        if (lastArgsRef.current) {
          callbackRef.current(...lastArgsRef.current);
        }
        maxWaitTimeoutRef.current = null;
        lastCallTimeRef.current = null;
        lastArgsRef.current = null;
        shouldTrailingCallRef.current = false;
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      }, maxWait);
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (trailing && (timeSinceLastCall >= delay || isFirstCall)) {
      timeoutRef.current = setTimeout(() => {
        if (!isLeadingCallRef.current || shouldTrailingCallRef.current) {
          if (lastArgsRef.current) {
            callbackRef.current(...lastArgsRef.current);
          }
        }
        timeoutRef.current = null;
        lastCallTimeRef.current = null;
        lastArgsRef.current = null;
        shouldTrailingCallRef.current = false;
        if (maxWaitTimeoutRef.current) {
          clearTimeout(maxWaitTimeoutRef.current);
          maxWaitTimeoutRef.current = null;
        }
      }, delay);
    }

    lastCallTimeRef.current = now;
    shouldTrailingCallRef.current = true;
  }, [delay, leading, trailing, maxWait]);

  useEffect(() => {
    return () => {
      clearTimeouts();
    };
  }, [clearTimeouts]);

  return [debouncedCallback as T, cancel, flush];
}