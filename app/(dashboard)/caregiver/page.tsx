"use client"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import {
  CalendarCheck,
  ChevronRight,
  ClipboardList,
  History,
  Building2,
  Home,
  Laptop,
  CalendarPlus,
  HelpCircle,
  ArrowRight,
  Pill,
  Clock,
  FolderOpen,
  FileText,
  Check,
  Heart,
  CheckCircle2,
} from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { cn } from "@/lib/utils"
import { useEmptyStates, useLoadingState } from "@/components/developer-toggle"
import { DashboardListSkeleton } from "@/components/dashboard-task-skeleton"
import { TodaysTasksEmptyState, UpcomingEventsEmptyState, PastEventsEmptyState } from "@/components/empty-states"
import { getRelativeDate, getDateUrgencyStyle } from "@/lib/date-utils"
import { useToast } from "@/components/ui/use-toast" // Import useToast
import { useState, useEffect } from "react"

function getStaticMapUrlFor(title: string) {
  // Pick sample locations for demo maps
  // You can swap these for real coordinates when available.
  let lat = 37.7749,
    lon = -122.4194 // San Francisco
  if (title.toLowerCase().includes("medication")) {
    lat = 34.0522
    lon = -118.2437 // Los Angeles
  } else if (title.toLowerCase().includes("check in")) {
    lat = 40.7128
    lon = -74.006 // New York
  } else if (title.toLowerCase().includes("therapy")) {
    lat = 47.6062
    lon = -122.3321 // Seattle
  }
  // 224x160 renders crisp in the 112x80 container on DPR 2 devices
  const size = "224x160"
  const zoom = 13
  // OSM Static Map service (no API key required)
  return `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lon}&zoom=${zoom}&size=${size}&maptype=mapnik&markers=${lat},${lon},lightblue1`
}

// Data set
const events = [
  {
    title: "Functional Assessment (Katz ADL, Lawton IADL)",
    date: new Date("2025-10-10"),
    status: "needs_action",
    description: "Assess daily living activities to guide support planning.",
    visitType: "clinic",
  },
  {
    title: "Sign Advanced Care Directive",
    date: new Date("2025-08-15"),
    status: "needs_action",
    description: "Legal document requires your review and signature.",
    visitType: "online",
  },
  {
    title: "Neurology Follow-up & MoCA",
    date: new Date("2025-08-20"),
    status: "upcoming",
    description: "Review progression with Dr. Jane Smith at the Memory Clinic.",
    visitType: "clinic",
  },
  {
    title: "Home-safety Assessment",
    date: new Date("2025-09-05"),
    status: "upcoming",
    description: "An occupational therapist will visit to evaluate fall risks.",
    visitType: "home",
  },
  {
    title: "Telehealth Check-in",
    date: new Date("2025-09-10"),
    status: "upcoming",
    description: "Quick check-in with the care team via video call.",
    visitType: "online",
  },
  {
    title: "Neuropsychology Evaluation",
    date: new Date("2025-07-15"),
    status: "completed",
    description: "MoCA score 18/30. CDR classified as 2 (moderate).",
    visitType: "clinic",
  },
]

const statusConfig = {
  needs_action: { label: "Needs Action", color: "bg-red-500", textColor: "text-white" },
  upcoming: { label: "Upcoming", color: "bg-blue-500", textColor: "text-white" },
  completed: { label: "Completed", color: "bg-green-600", textColor: "text-white" },
}

const pad = (n: number) => String(n).padStart(2, "0")

const DAILY_PREF_KEY = "mindspan:daily-adherence:enabled"

function getTodayKey() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `mindspan:daily-adherence:${yyyy}-${mm}-${dd}`
}

function DailyCareTasks() {
  const PREF_KEY = "mindspan:daily-adherence:enabled"
  const TODAY_KEY = getTodayKey()
  const { toast } = useToast()

  type TasksState = {
    meds?: Record<string, boolean>
    hydrate?: boolean
    walk?: boolean
    cognitive?: boolean
  }

  const medications = [
    { id: "donepezil", name: "Donepezil", dose: "10mg", route: "By mouth", time: "Morning" },
    { id: "memantine", name: "Memantine", dose: "10mg", route: "By mouth", time: "Evening" },
    { id: "vitaminD", name: "Vitamin D", dose: "2000 IU", route: "By mouth", time: "With breakfast" },
  ]

  const careInstructions = {
    hydrate: "Aim for 6-8 glasses throughout the day. Offer water with meals and snacks.",
    walk: "10-15 minutes of gentle walking or stretching, ideally mid-morning.",
    cognitive: "Engage in a favorite activity like reading, puzzles, or listening to music for 20+ minutes.",
  }

  const defaultMeds = medications.reduce((acc, med) => ({ ...acc, [med.id]: false }), {} as Record<string, boolean>)
  const DEFAULTS: TasksState = { meds: defaultMeds, hydrate: false, walk: false, cognitive: false }

  const [enabled, setEnabled] = useState(false)
  const [tasks, setTasks] = useState<TasksState>(DEFAULTS)

  // Initialize from storage
  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(PREF_KEY) === "1")
      const raw = localStorage.getItem(TODAY_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setTasks(parsed.tasks ?? DEFAULTS)
      }
    } catch {}
  }, [])

  // React to global toggle (from DailyCareToggle)
  useEffect(() => {
    function onToggle(e: Event) {
      const ce = e as CustomEvent<boolean>
      const nextEnabled = Boolean(ce.detail)
      setEnabled(nextEnabled)
      if (nextEnabled) {
        setTasks(DEFAULTS)
        try {
          localStorage.removeItem(TODAY_KEY)
        } catch {}
      }
    }
    window.addEventListener("mindspan:daily-care-toggle", onToggle as EventListener)
    return () => window.removeEventListener("mindspan:daily-care-toggle", onToggle as EventListener)
  }, [])

  // Persist for today
  useEffect(() => {
    try {
      localStorage.setItem(TODAY_KEY, JSON.stringify({ tasks }))
    } catch {}
  }, [tasks])

  if (!enabled) return null

  function toggleMed(medId: string) {
    setTasks((prev) => ({
      ...prev,
      meds: { ...prev.meds, [medId]: !prev.meds?.[medId] },
    }))
  }

  function toggleTask(id: "hydrate" | "walk" | "cognitive") {
    setTasks((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const otherTaskItems = [
    { id: "hydrate" as const, label: "Stayed hydrated", icon: Clock },
    { id: "walk" as const, label: "Gentle movement or walk", icon: Building2 },
    { id: "cognitive" as const, label: "Brain activity", icon: FolderOpen },
  ]

  const medsCompleted = Object.values(tasks.meds || {}).filter(Boolean).length
  const otherCompleted = [tasks.hydrate, tasks.walk, tasks.cognitive].filter(Boolean).length
  const completedCount = medsCompleted + otherCompleted
  const totalCount = medications.length + otherTaskItems.length

  return (
    <Card className="w-full overflow-hidden rounded-xl border bg-white shadow-sm">
      <CardHeader className="pb-3 px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-brand-primary">Daily Care Checklist</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Simple daily habits to support Michael's wellbeing
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-brand-primary">
              {completedCount}/{totalCount}
            </span>
            <div className="h-2 w-16 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 sm:px-6 pb-4 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Pill className="h-4 w-4 text-brand-primary" />
            <h3 className="text-sm font-semibold text-brand-primary">Medications</h3>
            <span className="text-xs text-slate-500">
              ({medsCompleted}/{medications.length} given)
            </span>
          </div>
          <ul className="space-y-2">
            {medications.map((med) => {
              const done = Boolean(tasks.meds?.[med.id])
              return (
                <li key={med.id}>
                  <button
                    onClick={() => toggleMed(med.id)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left",
                      done
                        ? "bg-green-50 border-green-200"
                        : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                    )}
                    aria-pressed={done}
                  >
                    <div
                      className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                        done ? "bg-green-500" : "bg-slate-100 border-2 border-slate-300",
                      )}
                    >
                      {done && <Check className="h-5 w-5 text-white" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={cn(
                            "text-base font-medium",
                            done ? "text-green-700 line-through" : "text-slate-700",
                          )}
                        >
                          {med.name}
                        </span>
                        <span
                          className={cn(
                            "text-sm font-semibold px-2 py-0.5 rounded-full",
                            done ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700",
                          )}
                        >
                          {med.dose}
                        </span>
                      </div>
                      <p className={cn("text-sm mt-0.5", done ? "text-green-600" : "text-slate-500")}>
                        {med.route} · {med.time}
                      </p>
                    </div>

                    {!done && (
                      <span className="text-xs text-slate-400 flex-shrink-0 hidden sm:block">Tap when given</span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="border-t border-slate-200" />

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="h-4 w-4 text-brand-primary" />
            <h3 className="text-sm font-semibold text-brand-primary">Daily Wellness</h3>
          </div>
          <ul className="space-y-2">
            {otherTaskItems.map(({ id, label, icon: Icon }) => {
              const done = Boolean(tasks[id])
              const instruction = careInstructions[id]
              return (
                <li key={id}>
                  <button
                    onClick={() => toggleTask(id)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left",
                      done
                        ? "bg-green-50 border-green-200"
                        : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                    )}
                    aria-pressed={done}
                  >
                    <div
                      className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                        done ? "bg-green-500" : "bg-slate-100 border-2 border-slate-300",
                      )}
                    >
                      {done && <Check className="h-5 w-5 text-white" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <Icon className={cn("h-5 w-5 flex-shrink-0", done ? "text-green-600" : "text-slate-500")} />
                        <span
                          className={cn(
                            "text-base font-medium",
                            done ? "text-green-700 line-through" : "text-slate-700",
                          )}
                        >
                          {label}
                        </span>
                      </div>
                      <p className={cn("text-sm mt-1 ml-8", done ? "text-green-600" : "text-slate-500")}>
                        {instruction}
                      </p>
                    </div>

                    {!done && (
                      <span className="text-xs text-slate-400 flex-shrink-0 hidden sm:block">Tap to complete</span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {completedCount > 0 && (
          <div className="mt-4 pt-4 border-t flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-500 hover:text-slate-700"
              onClick={() => {
                setTasks(DEFAULTS)
                try {
                  localStorage.removeItem(TODAY_KEY)
                } catch {}
                toast({ title: "Reset", description: "Checklist cleared for today." })
              }}
            >
              Start over
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function DailyCareToggle() {
  const { toast } = useToast()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(DAILY_PREF_KEY) === "1")
    } catch {}
  }, [])

  function onToggle(next: boolean) {
    setEnabled(next)
    try {
      localStorage.setItem(DAILY_PREF_KEY, next ? "1" : "0")
    } catch {}
    // Optional event for other parts of the app to react to.
    try {
      window.dispatchEvent(new CustomEvent("mindspan:daily-care-toggle", { detail: next }))
    } catch {}
    toast({
      title: next ? "Daily care tasks enabled" : "Daily care tasks disabled",
      description: next
        ? "We’ll add daily adherence tasks to your Home in a friendly, easy-to-use view."
        : "Daily adherence tasks will be hidden from Home.",
    })
  }

  return (
    <div
      className="flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5"
      role="group"
      aria-label="Daily care tasks preference"
    >
      <Checkbox id="daily-care" checked={enabled} onCheckedChange={onToggle} aria-describedby="daily-care-hint" />
      <label htmlFor="daily-care" className="text-sm text-brand-primary">
        I’d like help managing daily care tasks for my loved one
      </label>
      <span id="daily-care-hint" className="sr-only">
        {enabled ? "Enabled: Daily tasks will appear below." : "Disabled: Daily tasks hidden."}
      </span>
    </div>
  )
}

function buildCalendarTimes(date: Date) {
  // Default time window: 10:00–11:00 local, then encode as UTC stamps for Google Calendar
  const start = new Date(date.getTime())
  start.setHours(10, 0, 0, 0)
  const end = new Date(start.getTime())
  end.setHours(11, 0, 0, 0)
  const toUtcStamp = (d: Date) => new Date(d.getTime()).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  return { startUtc: toUtcStamp(start), endUtc: toUtcStamp(end) }
}

function buildGoogleCalendarUrl(title: string, date: Date) {
  const { startUtc, endUtc } = buildCalendarTimes(date)
  const base = "https://calendar.google.com/calendar/render?action=TEMPLATE"
  const text = encodeURIComponent(title)
  const dates = `${startUtc}/${endUtc}`
  return `${base}&text=${text}&dates=${dates}`
}

function buildIcsDataUrl(title: string, date: Date) {
  const { startUtc, endUtc } = buildCalendarTimes(date)
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mindspan//Portal//EN",
    "BEGIN:VEVENT",
    "UID:mindspan-appointment",
    `DTSTAMP:${startUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
}

function getDetailsHref(eventTitle: string) {
  if (eventTitle.startsWith("Functional Assessment")) {
    return "/health-assessments/functional-assessment"
  }
  if (eventTitle.startsWith("Sign Advanced Care Directive")) {
    return "/care-plan/advanced-directive"
  }
  return "/care-plan"
}

function getAppointmentId(eventTitle: string) {
  if (eventTitle.startsWith("Neurology Follow-up")) {
    return "neurology-followup"
  }
  if (eventTitle.startsWith("Home-safety Assessment")) {
    return "home-safety"
  }
  if (eventTitle.startsWith("Telehealth Check-in")) {
    return "telehealth-checkin"
  }
  return "neurology-followup" // fallback
}

export default function CaregiverDashboard() {
  const showEmptyStates = useEmptyStates()
  const forceLoading = useLoadingState()
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    // Show loading state for 3 seconds to simulate data fetching
    const timer = setTimeout(() => {
      setInitialLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const isLoading = initialLoading || forceLoading

  const needsActionEvents = events.filter((e) => e.status === "needs_action")
  const upcomingEvents = events.filter((e) => e.status === "upcoming")
  const pastEvents = events.filter((e) => e.status === "completed")

  return (
    <>
      <PageHeader
        title="Michael's Care Plan"
        description={`You have ${needsActionEvents.length} tasks that require your attention for Michael.`}
      />
      <div className="grid gap-6">
        <Card className="overflow-hidden rounded-xl bg-white">
          <div className="grid md:grid-cols-2">
            {/* Left: brand panel */}
            <div className="relative p-6 md:p-8 bg-brand-primary text-white">
              {/* Soft brand circles to add depth without obscuring content */}
              <div className="absolute inset-0 opacity-[0.08]" aria-hidden="true">
                <div className="absolute -top-24 -left-24 size-[360px] rounded-full bg-white" />
                <div className="absolute -bottom-20 -right-28 size-[420px] rounded-full bg-white" />
              </div>

              <div className="relative">
                <CardHeader className="p-0">
                  <CardTitle className="font-serif text-2xl">Michael&apos;s Care Plan</CardTitle>
                  <CardDescription className="text-white/85">
                    Your central hub for managing Michael&apos;s health journey.
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 mt-4 flex items-center gap-3">
                  <Link href="/care-plan">
                    <Button className="bg-brand-secondary hover:bg-brand-secondary/90 rounded-pill text-white">
                      View Full Plan <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("mindy:ask", {
                          detail: "What are the top priorities for Michael's care plan today?",
                        }),
                      )
                    }
                  >
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Ask Mindy
                  </Button>
                </CardContent>
              </div>
            </div>

            {/* Right: imagery without any overlay */}
            <div className="relative h-full min-h-[200px] w-full">
              {/* Reverted to the original header image as requested */}
              <Image
                src="/images/design-mode/mvh_A_professionally_illustrated_middle_aged_African_American_m_549428ba-19f5-4ab7-837f-20b6d5666ccc.png.jpeg"
                alt="Care recipient"
                className="object-cover"
                fill
              />
            </div>
          </div>
        </Card>

        {/* Today - grouped surface */}
        <Card className="border rounded-xl bg-white border-slate-300 overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2
                aria-label="Today’s tasks"
                className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold tracking-tight text-brand-primary"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-600">
                  <CheckCircle2 className="h-4 w-4 text-white" />
                </span>
                <span className="font-sans">{"Today’s tasks"}</span>
              </h2>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            {isLoading ? (
              <DashboardListSkeleton count={2} />
            ) : showEmptyStates || needsActionEvents.length === 0 ? (
              <TodaysTasksEmptyState />
            ) : (
              <ul className="space-y-3">
                {needsActionEvents.map((event, index) => (
                  <div
                    key={event.title}
                    className={cn(
                      "rounded-xl border bg-green-50/50 border-green-100 p-4 transition-colors hover:bg-green-50",
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Icon */}
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                          event.visitType === "clinic" && "bg-brand-primary/10",
                          event.visitType === "home" && "bg-green-100",
                          event.visitType === "online" && "bg-blue-100",
                        )}
                      >
                        {event.visitType === "clinic" && <Building2 className="h-6 w-6 text-brand-primary" />}
                        {event.visitType === "home" && <Home className="h-6 w-6 text-green-600" />}
                        {event.visitType === "online" && <Laptop className="h-6 w-6 text-blue-600" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900">{event.title}</p>
                        <p className="text-sm text-slate-500 mt-0.5">{event.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={cn("text-sm font-medium", getDateUrgencyStyle(event.date))}>
                            {getRelativeDate(event.date)}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-sm text-slate-400">{event.date.toDateString()}</span>
                        </div>
                      </div>

                      {/* Action */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Link href={getDetailsHref(event.title)}>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white rounded-full">
                            Take Action
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </ul>
            )}
          </CardContent>

          <CardFooter className="flex flex-col p-0 overflow-hidden">
            <div className="flex flex-col gap-3 p-6 pt-0 w-full">
              {/* Preference toggle anchored to this section */}
              <DailyCareToggle />

              {/* If the user enables the toggle, the full detailed goals (incl. Medications) appear here */}
              {isLoading ? (
                <div className="w-full rounded-xl border bg-white p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="space-y-2">
                      <Progress className="h-6 w-40" />
                      <Progress className="h-4 w-60" />
                    </div>
                    <Progress className="h-8 w-8 rounded-full" />
                  </div>
                  <div className="space-y-4">
                    <Progress className="h-12 w-full rounded-lg" />
                    <Progress className="h-12 w-full rounded-lg" />
                    <Progress className="h-12 w-full rounded-lg" />
                  </div>
                </div>
              ) : (
                <DailyCareTasks />
              )}
            </div>

            <Link
              href="/care-plan"
              className="group flex w-full items-center gap-4 border-t bg-slate-50 px-6 py-4 hover:bg-slate-100 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                  See the Complete Care Plan
                </p>
                <p className="text-sm text-slate-500 line-clamp-2 sm:line-clamp-1">
                  We're showing you today's most important tasks. Visit here for the full daily routine and schedule.
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-brand-primary transition-colors" />
            </Link>
          </CardFooter>
        </Card>

        {/* Upcoming - grouped surface */}
        <Card className="border rounded-xl bg-stone-50 overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary-light">
                <CalendarCheck className="h-4 w-4 text-white" />
              </span>
              <CardTitle className="text-xl md:text-2xl font-bold tracking-tight text-brand-primary">
                Upcoming
              </CardTitle>
            </div>
            <p className="text-sm text-slate-500 mt-1">Appointments and events coming up for Michael.</p>
          </CardHeader>

          <CardContent className="pt-0">
            {isLoading ? (
              <DashboardListSkeleton count={3} />
            ) : showEmptyStates || upcomingEvents.length === 0 ? (
              <UpcomingEventsEmptyState />
            ) : (
              <div className="rounded-xl border bg-white overflow-hidden">
                {upcomingEvents.map((event, index) => (
                  <div
                    key={event.title}
                    className={cn(
                      "p-4 transition-colors hover:bg-slate-50",
                      index !== upcomingEvents.length - 1 && "border-b",
                    )}
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                        {event.visitType === "clinic" && <Building2 className="h-6 w-6 text-brand-primary" />}
                        {event.visitType === "home" && <Home className="h-6 w-6 text-brand-primary" />}
                        {event.visitType === "online" && <Laptop className="h-6 w-6 text-brand-primary" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-brand-primary">{event.title}</p>
                          {event.visitType === "clinic" && (
                            <span className="text-xs bg-slate-100 text-slate-600 rounded-full px-2 py-0.5">
                              In-clinic
                            </span>
                          )}
                          {event.visitType === "online" && (
                            <span className="text-xs bg-blue-50 text-blue-600 rounded-full px-2 py-0.5">Online</span>
                          )}
                          {event.visitType === "home" && (
                            <span className="text-xs bg-green-50 text-green-600 rounded-full px-2 py-0.5">
                              Home Visit
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn("text-sm font-medium", getDateUrgencyStyle(event.date))}>
                            {getRelativeDate(event.date)}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-sm text-slate-400">{event.date.toDateString()}</span>
                        </div>
                      </div>

                      {/* Actions - simplified */}
                      <div className="flex items-center gap-2 shrink-0">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-full">
                              <CalendarPlus className="h-4 w-4 text-slate-500" />
                              <span className="sr-only">Add to calendar</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <a
                                href={buildGoogleCalendarUrl(event.title, event.date)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Google Calendar
                              </a>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a
                                href={buildIcsDataUrl(event.title, event.date)}
                                download={`${event.title.replace(/\s+/g, "-")}.ics`}
                              >
                                Download .ics
                              </a>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>

                        <Link href={`/appointments/${getAppointmentId(event.title)}`}>
                          <Button variant="outline" size="sm" className="rounded-full text-sm bg-transparent">
                            Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>

          <CardFooter className="p-0">
            <Link
              href="/appointments"
              className="group flex w-full items-center gap-4 border-t bg-slate-50 px-6 py-4 hover:bg-slate-100 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                <ClipboardList className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                  What the Doctor Said Last Time
                </p>
                <p className="text-sm text-slate-500">See action items and notes from your most recent appointment.</p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-brand-primary transition-colors" />
            </Link>
          </CardFooter>
        </Card>

        {/* Past - grouped surface */}
        <Card className="overflow-hidden border rounded-xl bg-stone-50">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-light-gray">
                <History className="h-4 w-4 text-brand-primary-light" />
              </span>
              <CardTitle className="text-xl md:text-2xl font-bold tracking-tight text-brand-primary">Past</CardTitle>
            </div>
            <p className="text-sm text-slate-500 mt-1">Previous appointments and reports to review.</p>
          </CardHeader>

          <CardContent className="pt-0">
            {isLoading ? (
              <DashboardListSkeleton count={2} />
            ) : showEmptyStates || pastEvents.length === 0 ? (
              <PastEventsEmptyState />
            ) : (
              <div className="rounded-xl border bg-white overflow-hidden">
                {pastEvents.map((event, index) => (
                  <div
                    key={event.title}
                    className={cn(
                      "p-4 transition-colors hover:bg-slate-50",
                      index !== pastEvents.length - 1 && "border-b",
                    )}
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                        <FileText className="h-6 w-6 text-slate-500" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-semibold text-brand-primary">{event.title}</p>
                        <p className="text-sm text-slate-500">{getRelativeDate(event.date)}</p>
                      </div>

                      {/* Actions - simplified */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                        <Link href={`/appointments/${getAppointmentId(event.title)}`}>
                          <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4">
                            View Report
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>

          <CardFooter className="p-0">
            <Link
              href="/documents"
              className="group flex w-full items-center gap-4 border-t bg-slate-50 px-6 py-4 hover:bg-slate-100 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100">
                <FileText className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                  Need to Look Something Up?
                </p>
                <p className="text-sm text-slate-500">
                  Quick refresher on appointments, discussions, and next steps you might want to reference.
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-brand-primary transition-colors" />
            </Link>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}
