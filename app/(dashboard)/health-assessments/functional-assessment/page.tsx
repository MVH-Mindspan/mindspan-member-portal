"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Send, ClipboardList, ArrowLeft, ShieldCheck } from "lucide-react"
import { EmbeddedMindyPrompts } from "@/components/embedded-mindy-prompts"
import { useEmptyStates } from "@/components/developer-toggle"
import { FunctionalAssessmentEmptyState } from "@/components/empty-states"

function askMindy(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("mindy:ask", { detail: message }))
  }
}

export default function FunctionalAssessmentDetailsPage() {
  const showEmptyStates = useEmptyStates()
  const patientName = "Michael"

  if (showEmptyStates) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Link href="/caregiver" className="group">
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-pill px-3 -ml-1 bg-transparent"
              aria-label="Back"
            >
              <ArrowLeft className="h-4 w-4 mr-1.5 transition-transform group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Back</span>
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-brand-primary">
            Functional Assessment (Katz ADL, Lawton IADL)
          </h1>
        </div>
        <FunctionalAssessmentEmptyState />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-8">
      {/* Header Section */}
      <div className="space-y-4">
        <Link href="/caregiver" className="inline-block group">
          <Button
            variant="ghost"
            size="lg"
            className="pl-0 hover:bg-transparent text-lg text-brand-gray hover:text-brand-primary transition-colors"
            aria-label="Return to previous page"
          >
            <ArrowLeft className="h-6 w-6 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Caregiver Dashboard
          </Button>
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-primary tracking-tight">
            Functional Assessment
          </h1>
          <p className="text-xl text-brand-gray-dark font-medium">
            Katz ADL & Lawton IADL Protocols
          </p>
        </div>
      </div>

      {/* Intro Card */}
      <Card className="bg-white border-none shadow-sm ring-1 ring-black/5">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl text-brand-primary">About this assessment</CardTitle>
          <CardDescription className="text-lg text-brand-gray-dark leading-relaxed mt-2">
            This assessment measures daily living activities and independence levels.
            It takes approximately <strong>10–15 minutes</strong> to complete and helps tailor Michael&apos;s care plan to his specific needs.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Action Options */}
      <div className="grid gap-8">
        {/* Option 1: Administer Together */}
        <Card className="border-2 border-brand-primary/10 hover:border-brand-primary/30 transition-colors shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 rounded-full bg-brand-primary/10">
                <Users className="h-8 w-8 text-brand-primary" />
              </div>
              <CardTitle className="text-2xl text-brand-primary">Administer together</CardTitle>
            </div>
            <CardDescription className="text-lg text-brand-gray-dark leading-relaxed">
              Best for visits or calls. You will guide Michael through the questions side‑by‑side.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button className="w-full sm:w-auto h-14 px-8 text-lg font-semibold rounded-full bg-brand-secondary hover:bg-brand-secondary/90 text-white shadow-md transition-all hover:scale-[1.02]">
              Start Assessment Now
            </Button>
            <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-medium rounded-full border-2 hover:bg-brand-gray-light/50">
              Preview Questions
            </Button>
          </CardFooter>

          <div className="px-6 pb-6 pt-2">
            <EmbeddedMindyPrompts
              title="Ask Mindy about this assessment"
              prompts={[
                {
                  label: "How should I prepare?",
                  message:
                    "How can I best prepare for this functional assessment? What should I expect during the evaluation?",
                },
                {
                  label: "What does this measure?",
                  message:
                    "Can you explain what this functional assessment measures and why it's important for my care?",
                },
              ]}
            />
          </div>
        </Card>

        {/* Option 2: Send to Patient */}
        <Card className="border-2 border-dashed border-brand-gray/30 hover:border-brand-primary/30 transition-colors bg-brand-gray-light/10">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 rounded-full bg-brand-secondary/10">
                <Send className="h-8 w-8 text-brand-secondary" />
              </div>
              <CardTitle className="text-2xl text-brand-primary">Send to {patientName}</CardTitle>
            </div>
            <CardDescription className="text-lg text-brand-gray-dark leading-relaxed">
              Michael completes this independently on his own device. You&apos;ll be notified immediately when he finishes.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-medium rounded-full border-2 bg-white hover:bg-brand-gray-light/50">
              Send Secure Link
            </Button>
            <Button variant="ghost" className="w-full sm:w-auto h-14 px-8 text-lg font-medium rounded-full text-brand-secondary hover:bg-brand-secondary/10">
              Copy Link
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Footer Info */}
      <div className="pt-6 border-t border-brand-gray/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-base text-brand-gray-dark flex items-center gap-2 bg-brand-primary/5 px-4 py-2 rounded-lg">
            <ShieldCheck className="h-5 w-5 text-brand-primary" />
            <span>Responses are private and HIPAA‑conscious.</span>
          </p>
          <Link href="/health-assessments">
            <Button variant="link" className="text-lg text-brand-primary hover:text-brand-primary-dark p-0 h-auto font-medium">
              View all assessments <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
