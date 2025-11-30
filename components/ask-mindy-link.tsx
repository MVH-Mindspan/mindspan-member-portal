"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import { HelpCircle, Sparkles } from "lucide-react"

type Props = {
  message: string
  label?: string
  className?: string
  ariaLabel?: string
  darkBackground?: boolean
  variant?: "icon" | "default" | "pill"
}

/**
 * Trigger for Mindy AI assistant.
 * - variant="icon": Icon-only button with tooltip
 * - variant="default": Text with Sparkles icon (for section headers)
 * - variant="pill": Pill-shaped button with text label (for action suggestions)
 */
export function AskMindyLink({
  message,
  label,
  className,
  ariaLabel,
  darkBackground = false,
  variant = "default",
}: Props) {
  const SEEN_KEY = "mindspan:mindy-icon-tooltip:seen"

  const [seen, setSeen] = React.useState<boolean>(true)
  const [open, setOpen] = React.useState<boolean>(false)

  React.useEffect(() => {
    try {
      setSeen(localStorage.getItem(SEEN_KEY) === "1")
    } catch {
      setSeen(true)
    }
  }, [])

  function onClick() {
    window.dispatchEvent(new CustomEvent("mindy:ask", { detail: message }))
  }

  function onOpenChange(next: boolean) {
    setOpen(next)
    if (next && !seen) {
      try {
        localStorage.setItem(SEEN_KEY, "1")
      } catch {}
      setSeen(true)
    }
  }

  if (variant === "icon") {
    return (
      <TooltipProvider delayDuration={150}>
        <Tooltip open={open} onOpenChange={onOpenChange}>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={ariaLabel ?? "Ask Mindy about this"}
              className={cn(
                "ask-mindy-button-icon",
                darkBackground ? "text-white/90 hover:text-white hover:bg-white/10 border border-white/30" : "",
                className,
              )}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onClick={onClick}
            >
              <HelpCircle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>

          <TooltipContent side="top" align="center" className="max-w-xs">
            {seen ? (
              <span>Ask Mindy</span>
            ) : (
              <div className="space-y-1">
                <p className="font-medium">Ask Mindy</p>
                <p className="text-xs text-muted-foreground">
                  Ask specific questions about anything you see in the portal. Mindy guides you with answers and can
                  connect you with Mindspan services.
                </p>
              </div>
            )}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  if (variant === "pill") {
    return (
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={cn("rounded-full px-4 h-9 text-sm font-normal bg-background hover:bg-muted", className)}
        onClick={onClick}
        aria-label={ariaLabel ?? label ?? "Ask Mindy"}
      >
        {label}
      </Button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 text-sm text-brand-secondary hover:text-brand-secondary/80 transition-colors",
        className,
      )}
      aria-label={ariaLabel ?? label ?? "Ask Mindy"}
    >
      <Sparkles className="h-4 w-4 text-brand-secondary" />
      <span>{label}</span>
    </button>
  )
}
