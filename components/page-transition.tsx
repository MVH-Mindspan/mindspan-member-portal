"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [])
  return (
    <div
      className={cn(
        "transition-opacity duration-300 ease-out",
        mounted ? "opacity-100" : "opacity-0"
      )}
    >
      {children}
    </div>
  )
}
