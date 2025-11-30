"use client"

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import {
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Sparkles,
  FileText,
  ChevronRight,
  Users,
  Share2,
  Copy,
  ClipboardList,
  Clock,
  MapPin,
  Calendar,
  Brain,
  ListChecks,
  RefreshCw,
  LinkIcon,
} from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import Link from "next/link"
import { useState } from "react"
import { useEmptyStates } from "@/components/developer-toggle"
import { HealthAssessmentsEmptyState } from "@/components/empty-states"
import { getRelativeDate, shouldShowRelativeDate } from "@/lib/date-utils"

const dueAssessments = [
  {
    title: "Functional Assessment (Katz ADL, Lawton IADL)",
    description: "Assess activities of daily living (ADL) and instrumental ADL to guide supports for CDR 2.",
    date: "Dec 8, 2025", // In 1 week - will show green "In 1 week"
    estimatedTime: "10–15 min",
    mode: "Clinic",
    hasMindy: true,
  },
  {
    title: "Depression Screening (PHQ‑9)",
    description: "Quick check for mood changes that may affect function and safety.",
    date: "Dec 4, 2025", // In 3 days - will show green "In 3 days"
    estimatedTime: "5 min",
    mode: "Home",
    hasMindy: true,
  },
  {
    title: "Engineering Spec: Example Card (No Mindy)",
    description: "This card represents the assessment state before Mindy is enabled or when AI is unavailable.",
    date: "Dec 22, 2025", // In 3 weeks - will show green "In 3 weeks"
    estimatedTime: "5 min",
    mode: "Dev",
    hasMindy: false,
  },
  {
    title: "Annual Cognitive Review",
    description: "Comprehensive yearly cognitive function assessment.",
    date: "Jan 15, 2026", // More than 4 weeks - will show date only
    estimatedTime: "30 min",
    mode: "Clinic",
    hasMindy: true,
  },
  {
    title: "Caregiver Wellness Check",
    description: "Evaluate caregiver stress levels and support needs.",
    date: "Feb 10, 2026", // More than 4 weeks - will show date only
    estimatedTime: "15 min",
    mode: "Home",
    hasMindy: true,
  },
].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

const completedAssessments = [
  {
    title: "Neuropsychology Evaluation",
    description: "MoCA 18/30. CDR classified as 2 (moderate). Counseling provided to caregiver.",
    date: "Jul 15, 2025",
  },
  {
    title: "Montreal Cognitive Assessment (MoCA)",
    description: "Brief cognitive screening to track changes over time.",
    date: "Apr 12, 2025",
  },
]

const availableAssessments = [
  {
    id: "moca",
    title: "Montreal Cognitive Assessment (MoCA)",
    shortName: "MoCA",
    description:
      "A quick 10-minute screening to check memory, attention, language, and thinking skills. Helps track changes over time.",
    whyItHelps: "Catches early signs of cognitive change so you can plan ahead and get the right support.",
    duration: "10–15 min",
    icon: Brain,
    available: true,
    href: "/health-assessments/moca",
  },
  {
    id: "mis",
    title: "Memory Impairment Screen (MIS)",
    shortName: "MIS",
    description: "A brief 4-minute memory test that checks recall of common words. Very simple and non-stressful.",
    whyItHelps: "A gentle way to monitor memory without overwhelming your loved one.",
    duration: "4–5 min",
    icon: ListChecks,
    available: true,
    href: "/health-assessments/mis",
  },
  {
    id: "phq9",
    title: "Depression Screening (PHQ-9)",
    shortName: "PHQ-9",
    description: "Checks for signs of low mood or depression that might affect daily life and thinking.",
    whyItHelps: "Mood changes can look like memory problems. This helps make sure we're treating the right thing.",
    duration: "5 min",
    icon: ClipboardList,
    available: false,
  },
  {
    id: "adl",
    title: "Activities of Daily Living (ADL/IADL)",
    shortName: "Katz ADL",
    description: "Measures ability to handle everyday tasks like bathing, dressing, cooking, and managing medications.",
    whyItHelps: "Helps you understand where your loved one needs help and where they can stay independent.",
    duration: "10–15 min",
    icon: ClipboardList,
    available: false,
  },
]

const expiredAssessmentLinks = [
  {
    title: "MoCA Cognitive Screen",
    sentTo: "Michael",
    expiredDate: "Nov 15, 2025",
  },
  {
    title: "PHQ-9 Depression Screening",
    sentTo: "Michael",
    expiredDate: "Nov 10, 2025",
  },
]

function askMindy(message: string) {
  window.dispatchEvent(new CustomEvent("mindy:ask", { detail: message }))
}

export default function HealthAssessmentsPage() {
  const [activeTab, setActiveTab] = useState("due")
  const showEmptyStates = useEmptyStates()
  const [libraryOpen, setLibraryOpen] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader title="Health Assessments" description="Track Michael's cognitive and functional assessments." />

      <Card className="border rounded-xl bg-stone-50 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-white">
              <FileText className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">Need a Different Assessment?</h2>
              <p className="text-slate-500 mt-1">
                Browse our library to find the right test for tracking cognitive health or daily function.
              </p>
            </div>
            <Dialog open={libraryOpen} onOpenChange={setLibraryOpen}>
              <DialogTrigger asChild>
                <Button className="shrink-0 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full px-6">
                  Browse Library
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Assessment Library</DialogTitle>
                  <DialogDescription className="text-base">
                    Choose an assessment to learn more about it or get started. These simple tests help you understand
                    and track your loved one's needs.
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 space-y-4">
                  {availableAssessments.map((assessment) => {
                    const Icon = assessment.icon
                    return (
                      <div
                        key={assessment.id}
                        className={`rounded-2xl border p-5 transition-all ${
                          assessment.available
                            ? "bg-white hover:border-brand-primary/30 hover:shadow-md cursor-pointer"
                            : "bg-slate-50 opacity-75"
                        }`}
                      >
                        <div className="flex gap-4">
                          <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                              assessment.available ? "bg-brand-primary/10" : "bg-slate-200"
                            }`}
                          >
                            <Icon
                              className={`h-7 w-7 ${assessment.available ? "text-brand-primary" : "text-slate-400"}`}
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900">{assessment.title}</h3>
                                <p className="text-slate-500 mt-1">{assessment.description}</p>

                                <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-100">
                                  <p className="text-sm text-green-800">
                                    <span className="font-semibold">Why it helps:</span> {assessment.whyItHelps}
                                  </p>
                                </div>

                                <div className="flex items-center gap-3 mt-3 text-sm text-slate-500">
                                  <span className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4" />
                                    {assessment.duration}
                                  </span>
                                  {!assessment.available && (
                                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                                      Coming Soon
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {assessment.available && (
                              <div className="mt-4 flex flex-wrap gap-2">
                                <Button className="bg-green-600 hover:bg-green-700 rounded-full text-white" asChild>
                                  <Link href={assessment.href || "#"} onClick={() => setLibraryOpen(false)}>
                                    <Users className="mr-2 h-4 w-4" />
                                    Start {assessment.shortName}
                                  </Link>
                                </Button>
                                <Button
                                  variant="outline"
                                  className="rounded-full bg-transparent"
                                  onClick={() => {
                                    window.dispatchEvent(
                                      new CustomEvent("mindy:ask", {
                                        detail: `Can you explain what the ${assessment.title} assessment involves and how to prepare for it?`,
                                      }),
                                    )
                                    setLibraryOpen(false)
                                  }}
                                >
                                  <Sparkles className="mr-2 h-4 w-4 text-orange-500" />
                                  Ask Mindy About This
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-sm text-slate-600 text-center">
                    <span className="font-medium">More assessments coming soon!</span> We're working on adding
                    depression screening, daily living assessments, and more to help you provide the best care.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="due" className="flex items-center justify-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-500" /> Due
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center justify-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-600" /> Completed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="due">
          <div className="mt-4 space-y-4">
            {showEmptyStates || dueAssessments.length === 0 ? (
              <HealthAssessmentsEmptyState />
            ) : (
              <>
                {dueAssessments.map((item) => (
                  <Card key={item.title} className="border rounded-xl bg-white overflow-hidden">
                    <div className="p-5">
                      <div className="flex gap-4">
                        {/* Icon Box */}
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
                          <ClipboardList className="h-7 w-7 text-blue-600" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                              <p className="text-slate-500 mt-1">{item.description}</p>

                              {/* Meta info row */}
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm">
                                {/* Date info with relative date */}
                                <div className="flex items-center gap-1.5">
                                  <Calendar className="h-4 w-4 text-slate-400" />
                                  {shouldShowRelativeDate(item.date) && (
                                    <span className="text-green-600 font-medium">{getRelativeDate(item.date)}</span>
                                  )}
                                  {shouldShowRelativeDate(item.date) && <span className="text-slate-400">·</span>}
                                  <span className="text-slate-500">{item.date}</span>
                                </div>
                                <span className="flex items-center gap-1.5 text-slate-500">
                                  <Clock className="h-4 w-4 text-slate-400" />
                                  {item.estimatedTime}
                                </span>
                                <span className="flex items-center gap-1.5 text-slate-500">
                                  <MapPin className="h-4 w-4 text-slate-400" />
                                  {item.mode}
                                </span>
                              </div>
                            </div>

                            {/* Actions - stacked vertically for cleaner look */}
                            <div className="flex flex-col gap-2 lg:shrink-0">
                              {item.title.startsWith("Functional Assessment") ? (
                                <Button
                                  className="bg-green-600 hover:bg-green-700 rounded-full text-white px-6"
                                  asChild
                                >
                                  <Link href="/health-assessments/functional-assessment">
                                    <Users className="mr-2 h-4 w-4" />
                                    Start Assessment
                                  </Link>
                                </Button>
                              ) : (
                                <Button className="bg-green-600 hover:bg-green-700 rounded-full text-white px-6">
                                  <Users className="mr-2 h-4 w-4" />
                                  Start Assessment
                                </Button>
                              )}

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" className="rounded-full bg-transparent">
                                    <Share2 className="mr-2 h-4 w-4" />
                                    Send to Michael
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                  <DropdownMenuItem className="cursor-pointer">
                                    <Copy className="mr-2 h-4 w-4" />
                                    Copy Link
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="cursor-pointer">
                                    <Share2 className="mr-2 h-4 w-4" />
                                    Share via Email
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Mindy AI Section - only for assessments with AI support */}
                      {item.hasMindy && (
                        <div className="border-t mt-4 pt-4">
                          <AskMindyLink
                            message={`I have questions about "${item.title}"`}
                            label="Have questions? Ask Mindy"
                          />

                          <div className="flex flex-wrap gap-2 mt-3">
                            <AskMindyLink
                              variant="pill"
                              message={`What does "${item.title}" involve?`}
                              label="What does this involve?"
                            />
                            <AskMindyLink
                              variant="pill"
                              message={`How long does "${item.title}" take?`}
                              label="How long will it take?"
                            />
                            <AskMindyLink
                              variant="pill"
                              message={`How can I prepare for "${item.title}" to get accurate results?`}
                              label="Tips for accurate results"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </>
            )}
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="mt-4 space-y-4">
            {showEmptyStates || completedAssessments.length === 0 ? (
              <HealthAssessmentsEmptyState />
            ) : (
              <>
                {completedAssessments.map((item) => (
                  <Card key={item.title} className="border rounded-xl bg-white overflow-hidden">
                    <div className="p-5">
                      <div className="flex gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100">
                          <CheckCircle className="h-7 w-7 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div>
                              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                              <p className="text-slate-500 mt-1">{item.description}</p>
                              <div className="flex items-center gap-1.5 mt-2 text-sm text-green-700">
                                <CheckCircle className="h-4 w-4" />
                                Completed {item.date}
                              </div>
                            </div>
                            <div className="flex flex-col gap-2 sm:shrink-0">
                              <Button variant="outline" className="rounded-full bg-transparent">
                                View Report <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                              <AskMindyLink
                                message={`Please summarize the results from "${item.title}" (${item.date}) and how they affect the care plan.`}
                                label="Ask Mindy"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {expiredAssessmentLinks.length > 0 && (
        <div className="mt-10 pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-slate-500">Recently Expired Assessment Links</h3>
          </div>

          <div className="space-y-2">
            {expiredAssessmentLinks.map((link, index) => (
              <div key={index} className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3 text-sm">
                  <LinkIcon className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-slate-600">{link.title}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400">Sent to {link.sentTo}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400">Expired {link.expiredDate}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-xs text-slate-500 hover:text-slate-700">
                  <RefreshCw className="h-3 w-3 mr-1.5" />
                  Generate New Link
                </Button>
              </div>
            ))}
          </div>

          <p className="mt-3 text-xs text-slate-400 max-w-xl">
            Assessment links expire after 7 days if not started. This helps protect privacy and ensures the accuracy of
            your assessments. You can generate a new link anytime.
          </p>
        </div>
      )}
    </div>
  )
}
