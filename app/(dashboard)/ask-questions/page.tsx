"use client"

import { EmptyState } from "@/components/empty-state"
import { Wrench } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { useEmptyStates } from "@/components/developer-toggle"
import { AskQuestionsEmptyState } from "@/components/empty-states"

export default function AskQuestionsPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <>
      <PageHeader title="Ask Questions" description="A direct line to Michael's care team." />
      <div className="mt-6">
        {showEmptyStates ? (
          <AskQuestionsEmptyState />
        ) : (
          <EmptyState
            icon={Wrench}
            title="Feature Coming Soon"
            description="We are building a secure messaging system to connect you directly with the care team. For now, use Chat with Mindy or contact the office."
          />
        )}
      </div>
    </>
  )
}
