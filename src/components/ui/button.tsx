'use client'

import type { ButtonVariant, ButtonSize } from '@/types/common'
import { cn } from '@/lib/utils'
import { forwardRef, cloneElement, isValidElement, type ReactElement } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: React.ReactNode
  asChild?: boolean
  children: React.ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-secondary active:bg-primary-dark shadow-sm hover:shadow-md',
  secondary:
    'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white active:bg-primary-dark',
  outline:
    'border-2 border-white text-white bg-transparent hover:bg-white/10 active:bg-white/15',
  whatsapp:
    'bg-whatsapp text-white hover:brightness-110 active:scale-[0.98]',
  call:
    'bg-phone text-white hover:brightness-110 active:scale-[0.98]',
  ghost:
    'bg-transparent text-primary hover:bg-primary/8 active:bg-primary/12',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  default: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  full: 'w-full px-6 py-3 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'default',
      icon,
      className,
      children,
      disabled,
      asChild,
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variantStyles[variant],
      sizeStyles[size],
      className,
    )

    if (asChild && isValidElement(children)) {
      return cloneElement(children as ReactElement<{ className?: string }>, {
        className: cn(classes, (children as ReactElement<{ className?: string }>).props.className),
      })
    }

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={classes}
        {...props}
      >
        {icon && <span className="size-4 shrink-0">{icon}</span>}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
