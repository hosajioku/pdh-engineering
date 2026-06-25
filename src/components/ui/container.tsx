import type { ContainerProps } from '@/types/common'
import { cn } from '@/lib/utils'

export function Container({ children, className, narrow }: ContainerProps) {
  return (
    <div className={cn(narrow ? 'container-narrow' : 'container-max', 'w-full', className)}>
      {children}
    </div>
  )
}
