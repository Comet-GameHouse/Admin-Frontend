import type { HTMLAttributes } from 'react'
import cn from '@lib/cn'

type CardVariant = 'elevated' | 'outline' | 'glass' | 'void'

type CardProps = {
  variant?: CardVariant
} & HTMLAttributes<HTMLDivElement>

const cardVariants: Record<CardVariant, string> = {
  elevated: 'border border-slate-800 bg-slate-900 shadow-lg',
  outline: 'border border-slate-700 bg-slate-900/50',
  glass: 'border border-white/10 bg-white/5 backdrop-blur-xl',
  void: 'border border-slate-900 bg-slate-950',
}

export const Card = ({ className, variant = 'elevated', ...props }: CardProps) => {
  return (
    <div
      className={cn('relative flex flex-col overflow-hidden rounded-xl p-6 transition-all', cardVariants[variant], className)}
      {...props}
    />
  )
}

type CardSectionProps = HTMLAttributes<HTMLDivElement>

export const CardHeader = ({ className, ...props }: CardSectionProps) => (
  <div className={cn('flex flex-col gap-2 pb-4', className)} {...props} />
)

export const CardTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-lg font-semibold text-slate-100', className)} {...props} />
)

export const CardDescription = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm text-slate-400', className)} {...props} />
)

export const CardContent = ({ className, ...props }: CardSectionProps) => (
  <div className={cn('text-sm text-slate-300', className)} {...props} />
)

export const CardFooter = ({ className, ...props }: CardSectionProps) => (
  <div className={cn('mt-auto flex items-center justify-end gap-3 pt-4', className)} {...props} />
)

Card.displayName = 'Card'

export type { CardProps, CardVariant }

