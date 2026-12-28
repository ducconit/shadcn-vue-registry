export type LayoutIcon =
  | ([string, { [key: string]: string | number }])[]
  | readonly (readonly [string, { readonly [key: string]: string | number }])[]

export interface LayoutBrand {
  name: string
  subtitle?: string
  url?: string
}

export interface LayoutNavSubItem {
  title: string
  url: string
}

export interface LayoutNavItem {
  title: string
  url: string
  icon?: LayoutIcon
  isActive?: boolean
  items?: LayoutNavSubItem[]
}

export interface LayoutProjectItem {
  name: string
  url: string
  icon?: LayoutIcon
}

export interface LayoutBreadcrumbItem {
  label: string
  href?: string
}

export interface LayoutNotification {
  id: string
  title: string
  description: string
  time: string
  read?: boolean
}

export interface LayoutUser {
  name: string
  email: string
  avatar?: string
  initials?: string
}
