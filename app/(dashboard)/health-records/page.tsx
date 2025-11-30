"use client"

import { EmptyState } from "@/components/empty-state"
import { Wrench } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { useEmptyStates } from "@/components/developer-toggle"
import { HealthRecordsEmptyState } from "@/components/empty-states"

export default function HealthRecordsPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <>
      <PageHeader title="Health Records" description="A consolidated view of Michael's medical history." />
      <div className="mt-6">
        {showEmptyStates ? (
          <HealthRecordsEmptyState />
        ) : (
          <EmptyState
            icon={Wrench}
            title="Feature Coming Soon"
            description="We are working on EHR integrations to provide a seamless view of medical documents. This feature will be available in a future update."
          />
        )}
      </div>
    </>
  )
}
