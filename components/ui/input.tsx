'use client';

'use client';

import React, { forwardRef, useState, useCallback, memo } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';

const inputVariants = cva(
  'flex w-full rounded-lg border bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'border-input',
        destructive: 'border-destructive focus-visible:ring-destructive',
        success: 'border-success focus-visible:ring-success',
        game: 'border-primary/50 bg-gradient-to-r from-background to-primary/5 focus-within:border-primary focus-within:from-background focus-within:to-primary/10',
      },
      size: {
        sm: 'h-8 px-2.5 py-1.5 text-xs',
        md: 'h-10 px-3 py-2 text-sm',
        lg: 'h-12 px-4 py-3 text-base',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      fullWidth: true,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  showPasswordToggle?: boolean;
}

const Input = memo(
  forwardRef<HTMLInputElement, InputProps>(
    (
      {
        className,
        variant,
        size,
        fullWidth,
        label,
        error,
        success,
        helperText,
        startIcon,
        endIcon,
        type = 'text',
        disabled,
        showPasswordToggle = type === 'password',
        id,
        ...props
      },
      ref
    ) => {
      const [showPassword, setShowPassword] = useState(false);
      const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
      const hasError = !!error;
      const hasSuccess = !!success && !hasError;

      const derivedVariant = hasError
        ? 'destructive'
        : hasSuccess
        ? 'success'
        : variant;

      const togglePasswordVisibility = useCallback(
        () => setShowPassword((prev) => !prev),
        []
      );

      const renderIcon = useCallback(() => {
        if (hasError) {
          return <AlertCircle className="h-4 w-4 text-destructive" />;
        }
        if (hasSuccess) {
          return <CheckCircle2 className="h-4 w-4 text-success" />;
        }
        return endIcon;
      }, [hasError, hasSuccess, endIcon]);

      const inputType = showPasswordToggle && type === 'password' && showPassword ? 'text' : type;

      return (
        <div className={cn('space-y-1.5', fullWidth ? 'w-full' : 'inline-block')}>
          {label && (
            <label
              htmlFor={inputId}
              className="text-sm font-medium leading-none text-foreground"
            >
              {label}
            </label>
          )}
          <div className="relative">
            {startIcon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                {startIcon}
              </div>
            )}
            <input
              id={inputId}
              type={inputType}
              disabled={disabled}
              className={cn(
                inputVariants({ variant: derivedVariant, size, fullWidth }),
                startIcon && 'pl-10',
                (renderIcon() || showPasswordToggle) && 'pr-10',
                className
              )}
              ref={ref}
              aria-invalid={hasError}
              aria-describedby={
                error || success || helperText
                  ? `${inputId}-description`
                  : undefined
              }
              {...props}
            />
            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center space-x-1">
              {showPasswordToggle && type === 'password' && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 rounded-sm"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={disabled}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </button>
              )}
              {renderIcon() && !showPasswordToggle && (
                <div>{renderIcon()}</div>
              )}
            </div>
          </div>
          {(error || success || helperText) && (
            <p
              id={`${inputId}-description`}
              className={cn(
                'text-sm',
                hasError && 'text-destructive',
                hasSuccess && 'text-success',
                !hasError && !hasSuccess && 'text-muted-foreground'
              )}
            >
              {error || success || helperText}
            </p>
          )}
        </div>
      );
    }
  )
);

Input.displayName = 'Input';

export { Input, inputVariants };