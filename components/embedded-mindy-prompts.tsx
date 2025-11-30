"use client"

import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

interface EmbeddedMindyPromptsProps {
  title?: string
  prompts: Array<{
    text?: string
    label?: string // Added label as alternative to text
    message: string
  }>
  className?: string
}

export function EmbeddedMindyPrompts({ title = "Ask Mindy", prompts, className = "" }: EmbeddedMindyPromptsProps) {
  const askMindy = (message: string) => {
    window.dispatchEvent(new CustomEvent("mindy:ask", { detail: message }))
  }

  return (
    <div className={`border-t border-brand-neutral-light pt-4 ${className}`}>
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
        <p className="text-sm font-medium text-brand-primary">{title}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt, index) => (
          <Button
            key={index}
            variant="outline"
            className="ask-mindy-button bg-transparent"
            onClick={() => askMindy(prompt.message)}
          >
            {prompt.text || prompt.label} {/* Use text or label property */}
          </Button>
        ))}
      </div>
    </div>
  )
}
