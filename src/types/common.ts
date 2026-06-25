export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'whatsapp' | 'call' | 'ghost'
export type ButtonSize = 'sm' | 'default' | 'lg' | 'full'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
  icon?: React.ReactNode
  asChild?: boolean
}

export interface SectionProps {
  children: React.ReactNode
  className?: string
  background?: 'white' | 'alt' | 'dark' | 'primary'
  id?: string
}

export interface ContainerProps {
  children: React.ReactNode
  className?: string
  narrow?: boolean
}

export interface PageHeaderProps {
  title: string
  description?: string
  breadcrumbs?: { label: string; href: string }[]
  background?: 'primary' | 'dark'
}
