import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ButtonProps } from '@/types/common'

interface LoadingButtonProps extends Omit<ButtonProps, 'asChild'> {
  isLoading?: boolean
  loadingText?: string
}

export function LoadingButton({
  isLoading = false,
  loadingText = 'Submitting...',
  children,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <Button disabled={isLoading || disabled} {...props}>
      {isLoading ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  )
}
