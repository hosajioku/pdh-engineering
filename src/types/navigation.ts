export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
  icon?: string
  description?: string
  highlighted?: boolean
}

export interface NavDropdown {
  label: string
  children: NavItem[]
  columns?: number
}
