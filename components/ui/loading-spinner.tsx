'use client';

import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  text?: string;
}

const LoadingSpinner = ({ 
  size = "md", 
  className,
  text = "Cargando..." 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16"
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
    xl: "text-lg"
  };

  return (
    <div className={cn(
      "flex flex-col items-center justify-center gap-4 p-8",
      className
    )}>
      <div className="relative">
        <div className={cn(
          "animate-spin rounded-full border-2 border-slate-200/20",
          sizeClasses[size]
        )} />
        <div className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-t-2 border-indigo-500",
          sizeClasses[size]
        )} />
      </div>
      {text && (
        <p className={cn(
          "text-slate-300 font-medium animate-pulse",
          textSizeClasses[size]
        )}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
