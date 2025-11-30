"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Calendar, Sparkles } from "lucide-react"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-3xl border bg-card text-card-foreground shadow-sm transition-all duration-200 hover:shadow-md",
      className,
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-2 p-8", className)} {...props} />
  ),
)
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-xl leading-relaxed tracking-tight font-bold font-sans", className)} {...props} />
  ),
)
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground leading-relaxed", className)} {...props} />
  ),
)
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    isEmpty?: boolean
    onBookAppointment?: () => void
    appointmentText?: string
  }
>(({ className, isEmpty, onBookAppointment, appointmentText = "Book New Appointment", ...props }, ref) => (
  <div ref={ref} className={cn("p-8 pt-0", className)} {...props}>
    {props.children}
    {isEmpty && onBookAppointment && (
      <div className="flex items-center justify-center pt-4 border-t border-border/50 mt-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBookAppointment}
          className="flex items-center gap-2 text-sm bg-transparent"
        >
          <Calendar className="h-4 w-4" />
          {appointmentText}
        </Button>
      </div>
    )}
  </div>
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-8 pt-0", className)} {...props} />
  ),
)
CardFooter.displayName = "CardFooter"

const CardSecondaryAction = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    onBookAppointment?: () => void
    appointmentText?: string
  }
>(({ className, onBookAppointment, appointmentText = "Book Appointment", ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center justify-between p-8 pt-4 border-t border-border/50", className)}
    {...props}
  >
    <Button
      variant="outline"
      size="sm"
      onClick={onBookAppointment}
      className="flex items-center gap-2 text-sm bg-transparent"
    >
      <Calendar className="h-4 w-4" />
      {appointmentText}
    </Button>
  </div>
))
CardSecondaryAction.displayName = "CardSecondaryAction"

const FeatureHighlightCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    icon?: React.ReactNode
    title?: string
    description?: string
    actions?: React.ReactNode
  }
>(({ className, icon, title, description, actions, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-lg border bg-gradient-to-r from-primary/5 to-accent/5 p-6", className)}
    {...props}
  >
    <div className="flex items-start gap-4">
      {icon && (
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">{icon}</div>
      )}
      <div className="flex-1">
        {title && <h3 className="font-medium text-lg">{title}</h3>}
        {description && <p className="text-sm text-muted-foreground mt-1 mb-4">{description}</p>}
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        {children}
      </div>
    </div>
  </div>
))
FeatureHighlightCard.displayName = "FeatureHighlightCard"

const AssessmentCardExample = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("rounded-3xl border bg-card text-card-foreground shadow-sm", className)} {...props}>
      <div className="border-b bg-muted/40 p-4 text-xs font-medium text-muted-foreground">
        DEV NOTE: This is an example card specification for the future "Mindy" integration. It demonstrates how AI
        suggestions should appear within an assessment context.
      </div>
      <div className="p-6">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-teal-700">
          <Sparkles className="h-4 w-4 text-orange-500" />
          Ask Mindy about this assessment
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted">
            What does this involve and how to prepare?
          </button>
          <button className="rounded-full border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted">
            How long will it take and where to do it?
          </button>
          <button className="rounded-full border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted">
            Tips for accurate results
          </button>
        </div>
      </div>
    </div>
  ),
)
AssessmentCardExample.displayName = "AssessmentCardExample"

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CardSecondaryAction,
  FeatureHighlightCard,
  AssessmentCardExample,
}
