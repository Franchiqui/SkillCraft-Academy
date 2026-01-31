'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const cardVariants = cva(
  'relative overflow-hidden rounded-2xl border bg-background font-sans',
  {
    variants: {
      variant: {
        default: 'border-slate-800/30 bg-gradient-to-br from-slate-900/80 to-slate-950/90',
        elevated: 'border-amber-500/20 bg-gradient-to-br from-amber-900/20 to-slate-950 shadow-[0_8px_32px_rgba(255,215,0,0.15)]',
        interactive: 'border-emerald-500/30 bg-gradient-to-br from-emerald-900/20 to-slate-950 hover:border-emerald-400/50 hover:shadow-[0_8px_32px_rgba(52,211,153,0.25)] transition-all duration-300 cursor-pointer',
        success: 'border-green-500/30 bg-gradient-to-br from-green-900/20 to-slate-950',
        warning: 'border-amber-500/30 bg-gradient-to-br from-amber-900/20 to-slate-950',
        danger: 'border-rose-500/30 bg-gradient-to-br from-rose-900/20 to-slate-950',
        skill: 'border-violet-500/30 bg-gradient-to-br from-violet-900/20 via-slate-950 to-slate-950',
        mission: 'border-cyan-500/30 bg-gradient-to-br from-cyan-900/20 via-slate-950 to-slate-950',
      },
      size: {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
      },
      glow: {
        true: 'before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-transparent before:via-current/5 before:to-transparent before:content-[""]',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      glow: false,
    },
  }
);

export interface CardProps
  extends Omit<React.ComponentPropsWithoutRef<typeof motion.div>, 'children'>,
    VariantProps<typeof cardVariants> {
  interactive?: boolean;
  disabled?: boolean;
  animation?: 'none' | 'hover-lift' | 'pulse';
  ariaLabel?: string;
  children?: React.ReactNode;
}

const Card = React.memo(
  React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant, size, glow, interactive, disabled, animation = 'none', ariaLabel, children, ...props }, ref) => {
      const isInteractive = interactive && !disabled;
      const [isHovered, setIsHovered] = React.useState(false);

      const animationProps = React.useMemo(() => {
        if (animation === 'hover-lift') {
          return {
            whileHover: { y: -4 },
            transition: { type: 'spring', stiffness: 400, damping: 25 },
          };
        }
        if (animation === 'pulse') {
          return {
            animate: { scale: [1, 1.02, 1] },
            transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' as const },
          };
        }
        return {};
      }, [animation]);

      const commonProps = {
        className: cn(
          cardVariants({ variant, size, glow }),
          disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          isInteractive && 'cursor-pointer select-none',
          className
        ),
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
        'aria-label': ariaLabel,
        'aria-disabled': disabled,
        role: isInteractive ? 'button' : 'region',
        tabIndex: isInteractive ? 0 : undefined,
        ...(isInteractive && {
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (props.onClick) (props.onClick as any)(e);
            }
          },
        }),
      } satisfies React.ComponentPropsWithoutRef<typeof motion.div>;

      const content = (
        <>
          {glow && (
            <div
              className={cn(
                'absolute inset-0 rounded-2xl pointer-events-none',
                'bg-gradient-to-r from-transparent via-current/5 to-transparent',
                isHovered && isInteractive && 'opacity-100',
                'transition-opacity duration-300'
              )}
              style={{
                maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
              }}
            />
          )}
          <div className="relative z-10 h-full">{children}</div>
        </>
      );

      return (
        <motion.div ref={ref} {...commonProps} {...(animation !== 'none' ? animationProps : {})} {...props}>
          {content}
        </motion.div>
      );
    }
  )
);
Card.displayName = 'Card';

const CardHeader = React.memo(
  React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
      <div
        ref={ref}
        className={cn('flex flex-col space-y-1.5 pb-4', className)}
        {...props}
      />
    )
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.memo(
  React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, children, ...props }, ref) => (
      <h3
        ref={ref}
        className={cn(
          'text-2xl font-bold leading-tight tracking-tight text-white',
          'bg-gradient-to-r from-amber-200 to-cyan-200 bg-clip-text text-transparent',
          'md:text-3xl',
          className
        )}
        {...props}
      >
        {children}
      </h3>
    )
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.memo(
  React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
      <p
        ref={ref}
        className={cn('text-sm text-slate-400 md:text-base', className)}
        {...props}
      />
    )
  )
);
CardDescription.displayName = 'CardDescription';

const CardContent = React.memo(
  React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
      <div ref={ref} className={cn('pt-0', className)} {...props} />
    )
  )
);
CardContent.displayName = 'CardContent';

const CardFooter = React.memo(
  React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
      <div
        ref={ref}
        className={cn('flex items-center pt-6', className)}
        {...props}
      />
    )
  )
);
CardFooter.displayName = 'CardFooter';

const CardBadge = React.memo(
  React.forwardRef<
    HTMLSpanElement,
    React.HTMLAttributes<HTMLSpanElement> & {
      variant?: 'xp' | 'level' | 'skill' | 'achievement' | 'mission';
    }
  >(({ className, variant = 'xp', ...props }, ref) => {
    const variantStyles = {
      xp: 'bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-300 border-emerald-500/30',
      level: 'bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-300 border-amber-500/30',
      skill: 'bg-gradient-to-r from-violet-500/20 to-violet-600/20 text-violet-300 border-violet-500/30',
      achievement: 'bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 text-cyan-300 border-cyan-500/30',
      mission: 'bg-gradient-to-r from-rose-500/20 to-rose-600/20 text-rose-300 border-rose-500/30',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
          'backdrop-blur-sm',
          variantStyles[variant],
          className
        )}
        {...props}
      />
    );
  })
);
CardBadge.displayName = 'CardBadge';

const CardProgress = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & {
      value: number;
      max?: number;
      showLabel?: boolean;
      variant?: 'default' | 'xp' | 'skill';
    }
  >(({ className, value, max = 100, showLabel = true, variant = 'default', ...props }, ref) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    
    const variantColors = {
      default: 'from-cyan-500 to-emerald-400',
      xp: 'from-amber-400 to-yellow-300',
      skill: 'from-violet-500 to-purple-400',
    };

    return (
      <div ref={ref} className={cn('space-y-2', className)} {...props}>
        {showLabel && (
          <div className="flex justify-between text-xs text-slate-400">
            <span>Progreso</span>
            <span className="font-semibold">{value}/{max}</span>
          </div>
        )}
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={cn(
              'h-full rounded-full bg-gradient-to-r',
              variantColors[variant],
              'shadow-[0_0_8px] shadow-current/30'
            )}
          />
        </div>
      </div>
    );
  })
);
CardProgress.displayName = 'CardProgress';

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CardBadge,
  CardProgress,
};