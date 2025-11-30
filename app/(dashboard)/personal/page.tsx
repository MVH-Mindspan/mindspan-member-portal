"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Heart,
  Brain,
  Users,
  CheckCircle2,
  Target,
  Calendar,
  Clock,
  ChevronRight,
  ClipboardList,
  Moon,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useEmptyStates, useLoadingState } from "@/components/developer-toggle"
import { PersonalHealthEmptyState } from "@/components/empty-states"
import { DashboardListSkeleton } from "@/components/dashboard-task-skeleton"
import { useEffect, useState } from "react"
import { getRelativeDate } from "@/lib/date-utils"
import { cn } from "@/lib/utils"

// Helper function to get personal task links
function getPersonalTaskLink(taskTitle: string) {
  if (taskTitle.includes("Cognitive Assessment")) {
    return "/personal/cognitive-assessment"
  }
  if (taskTitle.includes("Brain Training")) {
    return "/personal/brain-training"
  }
  if (taskTitle.includes("Sleep Quality")) {
    return "/personal/sleep-quality"
  }
  if (taskTitle.includes("Stress Management") || taskTitle.includes("Caregiver Stress")) {
    return "/personal/stress-management"
  }
  return "/personal"
}

// Helper to get icon for task type
function getTaskIcon(taskTitle: string) {
  if (taskTitle.includes("Cognitive") || taskTitle.includes("MoCA")) {
    return Brain
  }
  if (taskTitle.includes("Brain Training")) {
    return Sparkles
  }
  if (taskTitle.includes("Sleep")) {
    return Moon
  }
  if (taskTitle.includes("Stress") || taskTitle.includes("Support")) {
    return Heart
  }
  if (taskTitle.includes("medication")) {
    return ClipboardList
  }
  return Target
}

// Sarah's caregiving tasks - these should link to Michael's patient journey
const caregivingTasks = [
  {
    title: "Review Michael's medication adherence",
    date: "2025-08-12",
    status: "needs_action",
    description: "Check if Michael took his evening medications",
  },
  {
    title: "Prepare for Michael's neurology appointment",
    date: "2025-08-18",
    status: "upcoming",
    description: "Gather questions and recent observations for Dr. Smith",
  },
]

// Sarah's personal health tasks - these are for Sarah herself
const personalHealthTasks = [
  {
    title: "Cognitive Assessment (MoCA)",
    date: "2025-09-15",
    status: "needs_action",
    description: "6-month preventive cognitive screening",
    duration: "15-20 min",
  },
  {
    title: "Brain Training Session",
    date: "2025-08-12",
    status: "needs_action",
    description: "Complete 20-minute cognitive exercises",
    duration: "20 min",
  },
  {
    title: "Sleep Quality Review",
    date: "2025-08-14",
    status: "upcoming",
    description: "Review sleep patterns and stress levels",
    duration: "10 min",
  },
  {
    title: "Caregiver Stress Assessment",
    date: "2025-08-25",
    status: "upcoming",
    description: "Monthly check-in on caregiver burnout and wellbeing",
    duration: "15 min",
  },
]

const completedTasks = [
  {
    title: "Caregiver Support Group",
    date: "2025-07-20",
    description: "Monthly session on managing caregiver stress",
  },
  {
    title: "Baseline Cognitive Assessment",
    date: "2025-03-15",
    description: "Initial screening - results within normal range",
  },
  {
    title: "Sleep Hygiene Workshop",
    date: "2025-06-10",
    description: "Learned techniques for better sleep while caregiving",
  },
]

export default function PersonalDashboard() {
  const showEmptyStates = useEmptyStates()
  const forceLoading = useLoadingState()
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const isLoading = initialLoading || forceLoading

  const caregivingActionNeeded = caregivingTasks.filter((t) => t.status === "needs_action")
  const personalActionNeeded = personalHealthTasks.filter((t) => t.status === "needs_action")

  return (
    <>
      <PageHeader
        title="Welcome back, Sarah!"
        description={`You have ${caregivingActionNeeded.length + personalActionNeeded.length} tasks that need your attention.`}
      />
      <div className="grid gap-6">
        {/* Hero Card */}
        <Card className="overflow-hidden rounded-xl bg-white">
          <div className="grid md:grid-cols-2">
            {/* Left: brand panel */}
            <div className="relative p-6 md:p-8 bg-brand-primary text-white">
              {/* Soft brand circles */}
              <div className="absolute inset-0 opacity-[0.08]" aria-hidden="true">
                <div className="absolute -top-24 -left-24 size-[360px] rounded-full bg-white" />
                <div className="absolute -bottom-20 -right-28 size-[420px] rounded-full bg-white" />
              </div>

              <div className="relative">
                <CardHeader className="p-0">
                  <CardTitle className="text-2xl">Your Personal Health Hub</CardTitle>
                  <CardDescription className="text-white/85">
                    Manage your caregiving responsibilities and proactive health journey.
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 mt-4 flex items-center gap-3">
                  <Link href="/caregiver">
                    <Button className="bg-brand-secondary hover:bg-brand-secondary/90 rounded-pill text-white">
                      Switch to Michael's Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <AskMindyLink
                    darkBackground
                    message="What should I prioritize today for both my caregiving duties and my own preventive health, especially my cognitive wellness?"
                    label="Ask Mindy"
                  />
                </CardContent>
              </div>
            </div>

            {/* Right: imagery */}
            <div className="relative h-56 md:h-full">
              <img
                src="/images/design-mode/mvh_A_professionally_illustrated_middle_aged_woman_using_a_lapt_929a6b36-b49b-4e87-a9b0-0c169663eb3c.png.jpeg"
                alt="Woman managing her personal health journey"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </Card>

        {/* People in Your Care - Links to Michael's patient journey */}
        <Card className="overflow-hidden rounded-xl bg-white">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">People in Your Care</CardTitle>
                <CardDescription className="text-sm text-slate-500">Tasks related to Michael's care</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0 space-y-3">
            {isLoading ? (
              <DashboardListSkeleton count={2} />
            ) : showEmptyStates || caregivingTasks.length === 0 ? (
              <PersonalHealthEmptyState />
            ) : (
              caregivingTasks.map((task) => {
                const Icon = getTaskIcon(task.title)
                const relativeDate = getRelativeDate(task.date)
                const isUrgent = task.status === "needs_action"

                return (
                  <Card
                    key={task.title}
                    className={cn(
                      "rounded-xl border-2 transition-all",
                      isUrgent ? "bg-amber-50/50 border-amber-100" : "bg-white border-slate-100",
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl",
                            isUrgent ? "bg-amber-100" : "bg-slate-100",
                          )}
                        >
                          <Icon className={cn("h-6 w-6", isUrgent ? "text-amber-600" : "text-slate-600")} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900">{task.title}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{task.description}</p>

                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-slate-400" />
                              <span className={cn("font-medium", isUrgent ? "text-amber-600" : "text-slate-500")}>
                                {relativeDate}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 flex-shrink-0">
                          <Link href="/caregiver">
                            <Button
                              size="sm"
                              className={cn(
                                "rounded-full",
                                isUrgent
                                  ? "bg-amber-600 hover:bg-amber-700 text-white"
                                  : "bg-brand-primary hover:bg-brand-primary/90 text-white",
                              )}
                            >
                              {isUrgent ? "Take Action" : "View"}
                              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </CardContent>

          <CardFooter className="p-0">
            <Link
              href="/caregiver"
              className="group flex w-full items-center gap-4 border-t bg-slate-50 px-6 py-4 transition-colors hover:bg-slate-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                <Heart className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                  View Michael's Full Dashboard
                </p>
                <p className="text-sm text-slate-500">See all care tasks, appointments, and health records</p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-brand-primary transition-colors" />
            </Link>
          </CardFooter>
        </Card>

        {/* Your Health Journey - Sarah's personal health tasks */}
        <Card className="overflow-hidden rounded-xl bg-white">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                <Brain className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">Your Health Journey</CardTitle>
                <CardDescription className="text-sm text-slate-500">
                  Personal wellness and preventive care
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0 space-y-3">
            {isLoading ? (
              <DashboardListSkeleton count={3} />
            ) : showEmptyStates || personalHealthTasks.length === 0 ? (
              <PersonalHealthEmptyState />
            ) : (
              personalHealthTasks.map((task) => {
                const Icon = getTaskIcon(task.title)
                const relativeDate = getRelativeDate(task.date)
                const isUrgent = task.status === "needs_action"

                return (
                  <Card
                    key={task.title}
                    className={cn(
                      "rounded-xl border-2 transition-all",
                      isUrgent ? "bg-green-50/50 border-green-100" : "bg-white border-slate-100",
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl",
                            isUrgent ? "bg-green-100" : "bg-slate-100",
                          )}
                        >
                          <Icon className={cn("h-6 w-6", isUrgent ? "text-green-600" : "text-slate-600")} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900">{task.title}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{task.description}</p>

                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-slate-400" />
                              <span className={cn("font-medium", isUrgent ? "text-green-600" : "text-slate-500")}>
                                {relativeDate}
                              </span>
                            </div>
                            {task.duration && (
                              <div className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-slate-400" />
                                <span className="text-slate-500">{task.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 flex-shrink-0">
                          <Link href={getPersonalTaskLink(task.title)}>
                            <Button
                              size="sm"
                              className={cn(
                                "rounded-full",
                                isUrgent
                                  ? "bg-green-600 hover:bg-green-700 text-white"
                                  : "bg-brand-primary hover:bg-brand-primary/90 text-white",
                              )}
                            >
                              {isUrgent ? "Start Now" : "View"}
                              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </CardContent>

          <CardFooter className="p-0">
            <Link
              href="/health-assessments"
              className="group flex w-full items-center gap-4 border-t bg-slate-50 px-6 py-4 transition-colors hover:bg-slate-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <Target className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                  View All Health Goals
                </p>
                <p className="text-sm text-slate-500">Track your preventive health goals and progress</p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-brand-primary transition-colors" />
            </Link>
          </CardFooter>
        </Card>

        {/* Recent Activity */}
        <Card className="overflow-hidden rounded-xl bg-white">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                <CheckCircle2 className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-slate-900">Recent Activity</CardTitle>
                <CardDescription className="text-sm text-slate-500">Completed wellness activities</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0 space-y-3">
            {isLoading ? (
              <DashboardListSkeleton count={3} />
            ) : showEmptyStates || completedTasks.length === 0 ? (
              <PersonalHealthEmptyState />
            ) : (
              completedTasks.map((task) => {
                const Icon = getTaskIcon(task.title)

                return (
                  <Card key={task.title} className="rounded-xl border border-slate-100 bg-slate-50/50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-green-100">
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900">{task.title}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{task.description}</p>

                          <div className="flex items-center gap-1.5 mt-2 text-sm">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            <span className="text-slate-500">
                              {new Date(task.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                        </div>

                        <Button variant="outline" size="sm" className="rounded-full flex-shrink-0 bg-transparent">
                          View Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
