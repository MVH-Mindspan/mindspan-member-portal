"use client"

import React from "react"

import Link from "next/link"

import { AskMindyLink } from "@/components/ask-mindy-link"
import { EmbeddedMindyPrompts } from "@/components/embedded-mindy-prompts"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Brain, Calendar, HeartPulse, MapPin, Users, Sparkles, Share2, Copy, Check, Mail, UserPlus } from "lucide-react"

import { MedicationDetails } from "@/components/care/medications"
import { useEmptyStates } from "@/components/developer-toggle"
import { CareJourneyEmptyState } from "@/components/empty-states"

// ----- Data (CDR 2 / moderate) ------------------------------------------------

const history = [
  {
    date: "Jul 15, 2025",
    title: "Neuropsychology Evaluation",
    description: "MoCA 18/30; CDR classified as 2 (moderate). Counseling provided to caregiver.",
    icon: Brain,
  },
  {
    date: "May–Jul, 2025",
    title: "BP Monitoring Program",
    description: "Consistent average 120/80; no med changes required.",
    icon: HeartPulse,
  },
]

const upcoming = [
  {
    date: "Aug 20, 2025",
    title: "Neurology Follow‑up & MoCA",
    description: "Review progression; bring notes on sleep and mood.",
    icon: Calendar,
  },
  {
    date: "Sep 05, 2025",
    title: "Home‑Safety Assessment (OT)",
    description: "Evaluate fall risks; remove trip hazards and improve lighting.",
    icon: MapPin,
  },
  {
    date: "Q4 2025",
    title: "Caregiver Education Series",
    description: "Weekly webinar on managing moderate dementia and caregiver burnout.",
    icon: Users,
  },
]

function askMindy(message: string) {
  window.dispatchEvent(new CustomEvent("mindy:ask", { detail: message }))
}

// Build compact context string for Mindy prompts
function buildAssistantContext() {
  const past = `History: ${history.map((h) => `${h.date} - ${h.title}`).join("; ")}.`
  const plan = `Upcoming: ${upcoming.map((u) => `${u.date} - ${u.title}`).join("; ")}.`
  return [past, plan].join(" ")
}

// ----- Page -------------------------------------------------------------------

export default function CarePlanPage() {
  const context = buildAssistantContext()
  const showEmptyStates = useEmptyStates()

  const [shareUrl, setShareUrl] = React.useState<string>("")
  const [copied, setCopied] = React.useState(false)
  const [recipient, setRecipient] = React.useState("")
  const [inviteEmail, setInviteEmail] = React.useState("")
  const [inviteSent, setInviteSent] = React.useState(false)

  React.useEffect(() => {
    try {
      const url =
        typeof window !== "undefined" ? `${window.location.origin}/care-plan#care-journey` : "/care-plan#care-journey"
      setShareUrl(url)
    } catch {
      setShareUrl("/care-plan#care-journey")
    }
  }, [])

  return (
    <>
      {/* Hero — aligned to the preferred lockup with split visual and inner callout */}
      <Card className="mb-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition duration-200 hover:shadow-md">
        <div className="grid md:grid-cols-2">
          {/* Left column: content */}
          <div className="relative p-6 md:p-8">
            <CardHeader className="p-0 space-y-3">
              <div className="flex items-center gap-2">
                <Badge className="rounded-pill bg-brand-neutral-light text-brand-primary border-brand-neutral-light">
                  Care plan
                </Badge>
                <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
              </div>
              <CardTitle className="text-2xl md:text-3xl leading-tight text-brand-primary">
                Michael&apos;s Care Plan
              </CardTitle>
              <CardDescription className="text-brand-gray">
                Your central hub for managing appointments, assessments, and daily actions.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0 mt-5 space-y-4">
              {/* Inner rounded callout modeled after the loved design */}
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      type="button"
                      className="rounded-pill bg-brand-secondary hover:bg-brand-secondary/90 text-white"
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Invite to the Portal
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Share care plan</DialogTitle>
                      <DialogDescription>Send a link, invite by email, or share using your device.</DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                      {/* Copy link */}
                      <div className="space-y-2">
                        <Label htmlFor="share-link">Share link</Label>
                        <div className="flex gap-2">
                          <Input id="share-link" value={shareUrl} readOnly className="font-mono" />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(shareUrl)
                                setCopied(true)
                                setTimeout(() => setCopied(false), 1500)
                              } catch {
                                // no-op
                              }
                            }}
                          >
                            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                            {copied ? "Copied" : "Copy"}
                          </Button>
                        </div>
                      </div>

                      {/* Email composer */}
                      <div className="space-y-2">
                        <Label htmlFor="share-email">Send by email</Label>
                        <div className="flex gap-2">
                          <Input
                            id="share-email"
                            type="email"
                            placeholder="name@example.com"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            disabled={!recipient}
                            onClick={() => {
                              const subject = "Care Plan"
                              const body = `I’d like to share this care plan with you:\n\n${shareUrl}`
                              window.location.href = `mailto:${encodeURIComponent(
                                recipient,
                              )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
                            }}
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Compose
                          </Button>
                        </div>
                      </div>

                      {/* Invite to portal */}
                      <div className="space-y-2">
                        <Label htmlFor="invite-email">Invite to portal</Label>
                        <div className="flex gap-2">
                          <Input
                            id="invite-email"
                            type="email"
                            placeholder="caregiver@example.com"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            disabled={!inviteEmail || inviteSent}
                            onClick={async () => {
                              try {
                                // Simulate invite creation. In production, call a server action or route.
                                setInviteSent(true)
                                // Optionally copy a one-time invite link for convenience
                                await navigator.clipboard.writeText(shareUrl)
                                setTimeout(() => setInviteSent(false), 2000)
                              } catch {
                                setInviteSent(true)
                                setTimeout(() => setInviteSent(false), 2000)
                              }
                            }}
                          >
                            <UserPlus className="mr-2 h-4 w-4" />
                            {inviteSent ? "Invited" : "Send invite"}
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          They’ll get an email to create an account and view the care plan.
                        </p>
                      </div>
                    </div>

                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Done
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Link href="/appointments#upcoming" prefetch>
                  <Button
                    variant="outline"
                    className="rounded-pill border-brand-secondary text-brand-secondary bg-transparent hover:bg-brand-secondary/10 hover:text-brand-secondary"
                    aria-label="Go to upcoming appointments"
                  >
                    Upcoming appointments
                  </Button>
                </Link>
                <AskMindyLink
                  darkBackground
                  className="rounded-pill"
                  message="What are the top two priorities I should focus on in Michael’s care plan today?"
                />
              </div>
            </CardContent>
          </div>

          {/* Right column: preferred image (Source URL required) */}
          <div className="relative h-44 sm:h-56 md:h-auto">
            <img
              src="/images/design-mode/Hero35253.png"
              alt="Female healthcare provider in yellow suit with stethoscope sitting with older Black man in colorful sweater against vibrant geometric background"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-white/10" aria-hidden="true" />
          </div>
        </div>
      </Card>

      {/* Journey navigator: Past / Now / Future — retains structure, elevates callouts */}
      <Card id="care-journey" className="mt-6 bg-white scroll-mt-24 rounded-2xl shadow-sm ring-1 ring-black/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl text-brand-primary">Your care journey</CardTitle>
          <CardDescription>Browse history, what’s active now, and what’s planned next.</CardDescription>
        </CardHeader>

        <CardContent>
          {showEmptyStates || (history.length === 0 && upcoming.length === 0) ? (
            <CareJourneyEmptyState />
          ) : (
            <Tabs defaultValue="present" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="past">Past</TabsTrigger>
                <TabsTrigger value="present">Now</TabsTrigger>
                <TabsTrigger value="future">Future</TabsTrigger>
              </TabsList>

              {/* Past */}
              <TabsContent value="past" className="mt-4">
                <div className="space-y-4">
                  {history.map((item) => (
                    <TimelineItem
                      key={item.title}
                      date={item.date}
                      title={item.title}
                      description={item.description}
                      Icon={item.icon}
                      askMessage={`I have a question about the past item "${item.title}" from ${item.date}. Can you summarize the implications and any follow-ups? Context: ${context}`}
                    />
                  ))}
                </div>
              </TabsContent>

              {/* Present */}
              <TabsContent value="present" className="mt-4">
                <Accordion type="multiple" defaultValue={["today"]} className="w-full">
                  <AccordionItem value="today">
                    <AccordionTrigger className="font-semibold">Today & this week</AccordionTrigger>
                    <AccordionContent className="space-y-3 text-sm">
                      <ChecklistItem label="Daily medication taken" details={<MedicationDetails />} />
                      <ChecklistItem label="Hydration and meal plan followed" />
                      <ChecklistItem label="15–20 min cognitive activity" />
                      <ChecklistItem label="Walked 10–15 minutes (assisted if needed)" />
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="this-month">
                    <AccordionTrigger className="font-semibold">This month</AccordionTrigger>
                    <AccordionContent className="space-y-3 text-sm">
                      <ChecklistItem label="Upload questions for Neurology follow‑up" />
                      <ChecklistItem label="Schedule home safety checklist with OT" />
                      <ChecklistItem label="Add caregiver webinar sessions to calendar" />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              {/* Future */}
              <TabsContent value="future" className="mt-4">
                <div className="space-y-4">
                  {upcoming.map((item) => (
                    <TimelineItem
                      key={item.title}
                      date={item.date}
                      title={item.title}
                      description={item.description}
                      Icon={item.icon}
                      future
                      askMessage={`Question about upcoming "${item.title}" on ${item.date}. What should we expect and how should we prepare? Context: ${context}`}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </>
  )
}

// ----- Components -------------------------------------------------------------

function TimelineItem({
  date,
  title,
  description,
  Icon,
  future,
  askMessage,
}: {
  date: string
  title: string
  description: string
  Icon: React.ComponentType<{ className?: string }>
  future?: boolean
  askMessage: string
}) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full bg-brand-primary-light/90 ring-4 ring-brand-neutral-lighter" />
      <div className="ml-1 border-l-2 border-brand-neutral-lighter pl-6">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-brand-primary-light" />
          <p className="text-xs text-brand-gray">{date}</p>
        </div>
        <p className="mt-1 font-medium text-brand-primary">{title}</p>
        <p className="text-sm text-brand-gray">{description}</p>

        {/* Upgraded callout with hover animation */}
        <EmbeddedMindyPrompts
          title="Ask Mindy about this item"
          className="mt-3"
          prompts={
            future
              ? [
                  {
                    text: "What to expect and how to prepare?",
                    message: `What should we expect during "${title}" on ${date}, and how should we prepare?`,
                  },
                  {
                    text: "Top 3 questions to ask",
                    message: `Help me draft the top 3 questions to ask about "${title}" on ${date}.`,
                  },
                  {
                    text: "What should we bring?",
                    message: `Do we need to bring any documents, medications, or notes for "${title}" on ${date}?`,
                  },
                ]
              : [
                  {
                    text: "Summarize and next steps",
                    message: `Summarize "${title}" from ${date} and suggest next steps we should take now.`,
                  },
                  {
                    text: "Top 2 actions this week",
                    message: `Given "${title}" on ${date}, which two actions should we prioritize this week for CDR 2?`,
                  },
                  {
                    text: "Ask about this item",
                    message: askMessage,
                  },
                ]
          }
        />
      </div>
    </div>
  )
}

function ChecklistItem({ label, details }: { label: string; details?: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="flex items-start gap-2">
        <Checkbox className="mt-0.5" />
        <span className="text-brand-primary">{label}</span>
      </label>
      {details ? <div className="ml-6">{details}</div> : null}
    </div>
  )
}
