"use client"

import { useState, useEffect } from "react"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Eye, Loader2 } from "lucide-react"

const EMPTY_STATE_KEY = "mindspan:developer:empty-states"
const LOADING_STATE_KEY = "mindspan:developer:loading"

export function DeveloperToggle() {
  const [showEmptyStates, setShowEmptyStates] = useState(false)
  const [showLoading, setShowLoading] = useState(false)

  useEffect(() => {
    try {
      setShowEmptyStates(localStorage.getItem(EMPTY_STATE_KEY) === "1")
      setShowLoading(localStorage.getItem(LOADING_STATE_KEY) === "1")
    } catch {}
  }, [])

  function onToggleEmpty(next: boolean) {
    setShowEmptyStates(next)
    try {
      localStorage.setItem(EMPTY_STATE_KEY, next ? "1" : "0")
    } catch {}
    try {
      window.dispatchEvent(new CustomEvent("mindspan:empty-states-toggle", { detail: next }))
    } catch {}
  }

  function onToggleLoading(next: boolean) {
    setShowLoading(next)
    try {
      localStorage.setItem(LOADING_STATE_KEY, next ? "1" : "0")
    } catch {}
    try {
      window.dispatchEvent(new CustomEvent("mindspan:loading-toggle", { detail: next }))
    } catch {}

    if (next) {
      setTimeout(() => {
        setShowLoading(false)
        try {
          localStorage.setItem(LOADING_STATE_KEY, "0")
        } catch {}
        try {
          window.dispatchEvent(new CustomEvent("mindspan:loading-toggle", { detail: false }))
        } catch {}
      }, 5000)
    }
  }

  return (
    <div className="hidden md:flex items-center gap-4 rounded-full border bg-white/70 px-3 py-1.5">
      <div className="flex items-center gap-2">
        <Eye className="h-4 w-4 text-muted-foreground" />
        <Switch id="empty-states" checked={showEmptyStates} onCheckedChange={onToggleEmpty} size="sm" />
        <label htmlFor="empty-states" className="text-sm text-muted-foreground whitespace-nowrap cursor-pointer">
          Empty
        </label>
      </div>

      <div className="h-4 w-px bg-border" />

      <div className="flex items-center gap-2">
        <Loader2 className="h-4 w-4 text-muted-foreground" />
        <Switch id="loading-state" checked={showLoading} onCheckedChange={onToggleLoading} size="sm" />
        <label htmlFor="loading-state" className="text-sm text-muted-foreground whitespace-nowrap cursor-pointer">
          Loading
        </label>
      </div>

      {(showEmptyStates || showLoading) && (
        <Badge variant="secondary" className="text-xs ml-1">
          DEV
        </Badge>
      )}
    </div>
  )
}

export function useEmptyStates() {
  const [showEmptyStates, setShowEmptyStates] = useState(false)

  useEffect(() => {
    try {
      setShowEmptyStates(localStorage.getItem(EMPTY_STATE_KEY) === "1")
    } catch {}

    function onToggle(e: Event) {
      const ce = e as CustomEvent<boolean>
      setShowEmptyStates(Boolean(ce.detail))
    }

    window.addEventListener("mindspan:empty-states-toggle", onToggle as EventListener)
    return () => window.removeEventListener("mindspan:empty-states-toggle", onToggle as EventListener)
  }, [])

  return showEmptyStates
}

export function useLoadingState() {
  const [showLoading, setShowLoading] = useState(false)

  useEffect(() => {
    try {
      setShowLoading(localStorage.getItem(LOADING_STATE_KEY) === "1")
    } catch {}

    function onToggle(e: Event) {
      const ce = e as CustomEvent<boolean>
      setShowLoading(Boolean(ce.detail))
    }

    window.addEventListener("mindspan:loading-toggle", onToggle as EventListener)
    return () => window.removeEventListener("mindspan:loading-toggle", onToggle as EventListener)
  }, [])

  return showLoading
}
