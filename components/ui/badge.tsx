import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-all duration-300 overflow-hidden shadow-md',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-gradient-to-br from-primary to-primary/80 text-primary-foreground [a&]:hover:from-primary/90 [a&]:hover:to-primary/70 [a&]:hover:scale-105 [a&]:hover:shadow-lg',
        secondary:
          'glass border border-white/20 text-foreground [a&]:hover:glass-strong [a&]:hover:scale-105 [a&]:hover:shadow-lg',
        destructive:
          'border-transparent bg-gradient-to-br from-destructive to-destructive/80 text-white [a&]:hover:from-destructive/90 [a&]:hover:to-destructive/70 [a&]:hover:scale-105 [a&]:hover:shadow-lg focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        outline:
          'border border-white/30 glass text-foreground [a&]:hover:glass-strong [a&]:hover:scale-105 [a&]:hover:shadow-lg',
        success:
          'border-transparent bg-gradient-to-br from-emerald-500 to-teal-500 text-white [a&]:hover:from-emerald-600 [a&]:hover:to-teal-600 [a&]:hover:scale-105 [a&]:hover:shadow-lg',
        warning:
          'border-transparent bg-gradient-to-br from-amber-500 to-orange-500 text-white [a&]:hover:from-amber-600 [a&]:hover:to-orange-600 [a&]:hover:scale-105 [a&]:hover:shadow-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span'

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
