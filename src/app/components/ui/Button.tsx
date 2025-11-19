import { forwardRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'
import type { ButtonHTMLAttributes } from 'react'
import cn from '@lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'danger' | 'warning'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-cyan-500 text-white hover:bg-cyan-600 active:bg-cyan-700',
  secondary: 'bg-slate-700 text-slate-100 hover:bg-slate-600 active:bg-slate-500',
  outline: 'border border-cyan-500 text-cyan-100 bg-transparent hover:bg-cyan-500/10',
  ghost: 'text-slate-200 hover:bg-slate-800',
  success: 'bg-emerald-500 text-white hover:bg-emerald-600 active:bg-emerald-700',
  danger: 'bg-rose-500 text-white hover:bg-rose-600 active:bg-rose-700',
  warning: 'bg-amber-500 text-white hover:bg-amber-600 active:bg-amber-700',
}

const sizeStyles: Record<ButtonSize, string> = {
  xs: 'h-7 px-2 text-xs gap-1.5',
  sm: 'h-8 px-3 text-sm gap-2',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
}

type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: IconProp
  rightIcon?: IconProp
  loading?: boolean
  block?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = 'primary', size = 'md', leftIcon, rightIcon, loading = false, disabled, block, ...props }, ref) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed',
          variantStyles[variant],
          sizeStyles[size],
          block && 'w-full',
          className,
        )}
        {...props}
      >
        {loading ? (
          <FontAwesomeIcon icon="spinner" className="animate-spin" />
        ) : (
          <>
            {leftIcon && <FontAwesomeIcon icon={leftIcon} />}
            {children}
            {rightIcon && <FontAwesomeIcon icon={rightIcon} />}
          </>
        )}
      </button>
    )
  },
)

Button.displayName = 'Button'

export default Button
export type { ButtonProps, ButtonVariant, ButtonSize }

