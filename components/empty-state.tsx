import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export function EmptyState({
  icon: Icon,
  title,
  description,
  className,
  action, // Added action prop support
}: {
  icon: LucideIcon
  title: string
  description: string
  className?: string
  action?: React.ReactNode // Added optional action prop
}) {
  return (
    <Card className={cn("bg-white", className)}>
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-brand-neutral-light flex items-center justify-center">
          <Icon className="h-6 w-6 text-brand-primary" />
        </div>
        <CardTitle className="text-2xl text-brand-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-center text-sm text-brand-gray max-w-md mx-auto">{description}</p>
        {action && <div className="flex justify-center mt-4">{action}</div>}
      </CardContent>
    </Card>
  )
}
