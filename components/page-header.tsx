import type React from "react"
import type { LucideIcon } from "lucide-react"

type Props = {
  title: string
  description?: string
  icon?: LucideIcon
  action?: React.ReactNode
  className?: string
}

export function PageHeader({ title, description, icon: Icon, action, className }: Props) {
  // Intentionally render nothing per request to remove the header and its content.
  return null
}
