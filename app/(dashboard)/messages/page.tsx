"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEmptyStates } from "@/components/developer-toggle"
import { MessagesEmptyState } from "@/components/empty-states"

export default function MessagesPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <div className="mx-auto w-full max-w-4xl">
      {showEmptyStates ? (
        <MessagesEmptyState />
      ) : (
        <Card className="rounded-xl border bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-brand-primary">Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Start a new conversation or view existing threads. This page is connected from the header paper‑plane
              icon.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
