import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'glass border-white/20 placeholder:text-muted-foreground/60 focus-visible:glass-strong focus-visible:border-primary/40 focus-visible:ring-primary/30 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:glass-strong hover:border-white/30 flex field-sizing-content min-h-24 w-full rounded-xl border px-4 py-3 text-base shadow-md transition-all duration-300 outline-none focus-visible:ring-[3px] focus-visible:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
