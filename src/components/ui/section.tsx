import type { SectionProps } from '@/types/common'
import { cn } from '@/lib/utils'

const backgroundMap = {
  white: 'bg-white',
  alt: 'bg-background-alt',
  dark: 'bg-background-dark',
  primary: 'bg-primary',
}

export function Section({ children, className, background = 'white', id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-10 md:py-12',
        backgroundMap[background],
        background === 'dark' && 'text-text-light',
        className,
      )}
    >
      {children}
    </section>
  )
}
