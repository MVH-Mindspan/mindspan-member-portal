"use client"

import { useEffect } from "react"

/**
 * ScrollToTopOnLoad
 * Forces the window scroll position to the top on initial client mount.
 * Uses rAF + a short timeout to overcome any late focus that might scroll the page.
 */
export function ScrollToTopOnLoad() {
  useEffect(() => {
    const reset = () => {
      try {
        // Primary reset
        window.scrollTo({ top: 0, left: 0, behavior: "auto" })
        // Belt and suspenders for some browsers
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
      } catch {
        // no-op
      }
    }

    const raf = requestAnimationFrame(() => {
      reset()
      // In case any late effects (e.g., focusing an input) move the page
      setTimeout(reset, 60)
    })

    return () => cancelAnimationFrame(raf)
  }, [])

  return null
}
