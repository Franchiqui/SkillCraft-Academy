'use client';

import React, { forwardRef, useCallback, useEffect, useId, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import ReactDOM from 'react-dom';
import { X, AlertCircle, CheckCircle, Info, Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const modalVariants = cva(
  'relative transform overflow-hidden rounded-2xl bg-sca-bg p-6 text-left shadow-2xl transition-all',
  {
    variants: {
      size: {
        sm: 'w-full max-w-md',
        md: 'w-full max-w-lg',
        lg: 'w-full max-w-2xl',
        xl: 'w-full max-w-4xl',
        full: 'w-full max-w-[95vw] h-[90vh]',
      },
      variant: {
        default: 'border border-sca-border',
        glass: 'backdrop-blur-xl bg-sca-bg/80 border border-sca-border/20',
        elevated: 'bg-gradient-to-br from-sca-primary/5 to-transparent border border-sca-border',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'default',
    },
  }
);

const iconVariants = cva('mx-auto flex h-12 w-12 items-center justify-center rounded-full', {
  variants: {
    intent: {
      default: 'bg-sca-primary/10 text-sca-primary',
      success: 'bg-green-100 text-green-600',
      warning: 'bg-yellow-100 text-yellow-600',
      error: 'bg-red-100 text-red-600',
      info: 'bg-blue-100 text-blue-600',
    },
  },
  defaultVariants: {
    intent: 'default',
  },
});

export interface ModalProps extends VariantProps<typeof modalVariants> {
  open: boolean;
  onClose: () => void;
  onOpen?: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  initialFocus?: React.RefObject<HTMLElement>;
  loading?: boolean;
  intent?: 'default' | 'success' | 'warning' | 'error' | 'info';
  icon?: React.ReactNode;
  preventScroll?: boolean;
  portal?: boolean;
  className?: string;
  overlayClassName?: string;
  transitionDuration?: number;
  showBackdrop?: boolean;
}

export interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
  showDivider?: boolean;
}

export interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
  showDivider?: boolean;
  align?: 'left' | 'center' | 'right' | 'between';
}

export interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
  padded?: boolean;
}

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onClose,
      onOpen,
      children,
      title,
      description,
      showCloseButton = true,
      closeOnOverlayClick = true,
      closeOnEsc = true,
      initialFocus,
      loading = false,
      intent = 'default',
      icon,
      preventScroll = true,
      portal = true,
      size = 'md',
      variant = 'default',
      className,
      overlayClassName,
      transitionDuration = 200,
      showBackdrop = true,
    },
    ref
  ) => {
    const modalId = useId();
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = useCallback(() => {
      if (loading) return;
      setIsClosing(true);
      setTimeout(() => {
        onClose();
        setIsClosing(false);
      }, transitionDuration);
    }, [loading, onClose, transitionDuration]);

    const handleOverlayClick = useCallback(
      (e: React.MouseEvent) => {
        if (!closeOnOverlayClick || loading) return;
        if (e.target === e.currentTarget) {
          handleClose();
        }
      },
      [closeOnOverlayClick, loading, handleClose]
    );

    useEffect(() => {
      if (preventScroll && open) {
        document.body.style.overflow = 'hidden';
        return () => {
          document.body.style.overflow = 'unset';
        };
      }
    }, [preventScroll, open]);

    useEffect(() => {
      if (open && onOpen) {
        onOpen();
      }
    }, [open, onOpen]);

    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (closeOnEsc && e.key === 'Escape' && open && !loading) {
          handleClose();
        }
      };
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [closeOnEsc, open, loading, handleClose]);

    const renderIcon = () => {
      if (icon) return icon;
      switch (intent) {
        case 'success':
          return <CheckCircle className="h-6 w-6" aria-hidden="true" />;
        case 'warning':
          return <AlertCircle className="h-6 w-6" aria-hidden="true" />;
        case 'error':
          return <X className="h-6 w-6" aria-hidden="true" />;
        case 'info':
          return <Info className="h-6 w-6" aria-hidden="true" />;
        default:
          return null;
      }
    };

    const content = (
      <Transition.Root show={open} as={React.Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          initialFocus={initialFocus}
          onClose={closeOnOverlayClick && !loading ? handleClose : () => {}}
          id={modalId}
        >
          {showBackdrop && (
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div
                className={cn(
                  'fixed inset-0 bg-sca-overlay backdrop-blur-sm transition-opacity',
                  overlayClassName
                )}
                aria-hidden="true"
              />
            </Transition.Child>
          )}

          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div
              className="flex min-h-full items-center justify-center p-4 text-center sm:p-0"
              onClick={handleOverlayClick}
            >
              <Transition.Child
                as={React.Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel
                  ref={ref}
                  className={cn(modalVariants({ size, variant, className }))}
                  style={{
                    animation: isClosing ? 'modalClose 0.2s ease-out' : undefined,
                  }}
                >
                  {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-sca-bg/80 backdrop-blur-sm">
                      <Loader2 className="h-8 w-8 animate-spin text-sca-primary" />
                    </div>
                  )}

                  {showCloseButton && !loading && (
                    <button
                      type="button"
                      className="absolute right-4 top-4 rounded-lg p-1.5 text-sca-muted hover:bg-sca-muted/10 hover:text-sca-foreground focus:outline-none focus:ring-2 focus:ring-sca-primary focus:ring-offset-2 disabled:pointer-events-none"
                      onClick={handleClose}
                      disabled={loading}
                      aria-label="Close modal"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}

                  {(icon || intent !== 'default') && (
                    <div className={cn(iconVariants({ intent }), 'mb-4')}>
                      {renderIcon()}
                    </div>
                  )}

                  {title && (
                    <Dialog.Title
                      as="h3"
                      className="mb-2 text-xl font-semibold leading-6 text-sca-foreground"
                    >
                      {title}
                    </Dialog.Title>
                  )}

                  {description && (
                    <Dialog.Description className="mb-6 text-sm text-sca-muted">
                      {description}
                    </Dialog.Description>
                  )}

                  {children}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    );

    if (portal && typeof document !== 'undefined') {
      return ReactDOM.createPortal(content, document.body);
    }

    return content;
  }
);

Modal.displayName = 'Modal';

const ModalHeader: React.FC<ModalHeaderProps> = ({
  children,
  className,
  showDivider = true,
}) => (
  <div className={cn('mb-6', showDivider && 'pb-4 border-b border-sca-border', className)}>
    {children}
  </div>
);

const ModalFooter: React.FC<ModalFooterProps> = ({
  children,
  className,
  showDivider = true,
  align = 'right',
}) => {
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div
      className={cn(
        'mt-6 flex flex-wrap gap-3',
        showDivider && 'pt-4 border-t border-sca-border',
        alignmentClasses[align],
        className
      )}
    >
      {children}
    </div>
  );
};

const ModalContent: React.FC<ModalContentProps> = ({
  children,
  className,
  scrollable = false,
  padded = true,
}) => (
  <div
    className={cn(
      'text-sca-foreground',
      padded && 'px-1',
      scrollable && 'max-h-[60vh] overflow-y-auto pr-4',
      className
    )}
  >
    {children}
  </div>
);

export { Modal, ModalHeader, ModalFooter, ModalContent };