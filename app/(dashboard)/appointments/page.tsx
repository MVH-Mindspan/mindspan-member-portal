"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, MapPin, Video, FileText, CalendarPlus, Building2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { EmbeddedMindyPrompts } from "@/components/embedded-mindy-prompts"
import { useEmptyStates } from "@/components/developer-toggle"
import { AppointmentsEmptyState, UpcomingEventsEmptyState } from "@/components/empty-states"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { getRelativeDate, getDateUrgencyStyle } from "@/lib/date-utils"

const upcomingAppointments = [
  {
    title: "Neurology Follow‑up & MoCA",
    provider: "Dr. Jane Smith",
    specialty: "Neurology",
    date: "Aug 20, 2025",
    time: "10:00 AM",
    location: "Memory Clinic, 123 Main St, Suite 400",
    type: "in_person" as const,
  },
  {
    title: "Caregiver Coaching Session",
    provider: "Erin Patel, LCSW",
    specialty: "Caregiver Support",
    date: "Sep 2, 2025",
    time: "2:30 PM",
    location: "Telehealth",
    type: "virtual" as const,
  },
]

const pastAppointments = [
  {
    title: "Neuropsychology Evaluation",
    provider: "Dr. Lee Park",
    specialty: "Neuropsychology",
    date: "Jul 15, 2025",
    time: "1:00 PM",
    location: "Telehealth",
  },
  {
    title: "Primary Care Check‑in",
    provider: "Dr. Alvarez",
    specialty: "Internal Medicine",
    date: "Jun 5, 2025",
    time: "9:00 AM",
    location: "Community Health Center",
  },
]

function buildCalendarTimes(dateStr: string) {
  const start = new Date(`${dateStr} 10:00`)
  const end = new Date(start.getTime() + 60 * 60 * 1000)
  const toUtcStamp = (d: Date) => new Date(d.getTime()).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  return { startUtc: toUtcStamp(start), endUtc: toUtcStamp(end) }
}

function buildGoogleCalendarUrl(title: string, dateStr: string) {
  const { startUtc, endUtc } = buildCalendarTimes(dateStr)
  const base = "https://calendar.google.com/calendar/render?action=TEMPLATE"
  const text = encodeURIComponent(title)
  const dates = `${startUtc}/${endUtc}`
  return `${base}&text=${text}&dates=${dates}`
}

function buildIcsDataUrl(title: string, dateStr: string) {
  const { startUtc, endUtc } = buildCalendarTimes(dateStr)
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

export default function AppointmentsPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <>
      <PageHeader
        title="Appointments"
        description="Manage Michael's upcoming and past appointments."
        action={<Button className="bg-brand-secondary hover:bg-brand-secondary/90 rounded-full">Schedule New</Button>}
      />
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <div className="mt-4">
            {showEmptyStates || upcomingAppointments.length === 0 ? (
              <UpcomingEventsEmptyState />
            ) : (
              <div className="space-y-4">
                {upcomingAppointments.map((appt) => (
                  <Card key={appt.title} className="border rounded-xl bg-white overflow-hidden">
                    <div className="p-6 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                        {/* Icon */}
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10">
                          {appt.type === "virtual" ? (
                            <Video className="h-7 w-7 text-brand-primary" />
                          ) : (
                            <Building2 className="h-7 w-7 text-brand-primary" />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-semibold text-brand-primary">{appt.title}</h3>
                            {appt.type === "virtual" && (
                              <Badge className="bg-blue-50 text-blue-600 border-transparent rounded-full">
                                Virtual
                              </Badge>
                            )}
                            {appt.type === "in_person" && (
                              <Badge className="bg-slate-100 text-slate-600 border-transparent rounded-full">
                                In-person
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mt-1">
                            {appt.provider} • {appt.specialty}
                          </p>

                          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                            <div className="flex items-center gap-2">
                              <CalendarIcon className="h-4 w-4 text-slate-400" />
                              <span className={cn("font-medium", getDateUrgencyStyle(appt.date))}>
                                {getRelativeDate(appt.date)}
                              </span>
                              <span className="text-slate-300">•</span>
                              <span className="text-slate-500">{appt.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-brand-primary font-medium">
                              <Clock className="h-4 w-4" />
                              {appt.time}
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                              <MapPin className="h-4 w-4" />
                              {appt.location}
                            </div>
                          </div>

                          {/* Mindy prompts */}
                          <div className="mt-4 pt-4 border-t">
                            <EmbeddedMindyPrompts
                              title="Ask Mindy about your appointment"
                              prompts={[
                                {
                                  text: "What should I prepare?",
                                  message: `For "${appt.title}" on ${appt.date} with ${appt.provider}, what should we prepare?`,
                                },
                                {
                                  text: "Questions to ask",
                                  message: `Help me frame questions for "${appt.title}" on ${appt.date}.`,
                                },
                              ]}
                            />
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap lg:flex-col items-start gap-2 lg:shrink-0">
                          {appt.type === "virtual" && (
                            <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full">
                              <Video className="mr-2 h-4 w-4" /> Join Call
                            </Button>
                          )}
                          {appt.type === "in_person" && (
                            <Button variant="outline" className="rounded-full bg-transparent">
                              <MapPin className="mr-2 h-4 w-4" /> Directions
                            </Button>
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" className="rounded-full bg-transparent">
                                <CalendarPlus className="mr-2 h-4 w-4" />
                                Add to Calendar
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <a
                                  href={buildGoogleCalendarUrl(appt.title, appt.date)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Google Calendar
                                </a>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <a
                                  href={buildIcsDataUrl(appt.title, appt.date)}
                                  download={`${appt.title.replace(/\s+/g, "-")}.ics`}
                                >
                                  Download .ics
                                </a>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="past">
          <div className="mt-4">
            {showEmptyStates || pastAppointments.length === 0 ? (
              <AppointmentsEmptyState />
            ) : (
              <div className="space-y-4">
                {pastAppointments.map((appt) => (
                  <Card key={appt.title} className="border rounded-xl bg-white overflow-hidden">
                    <div className="p-6 transition-colors hover:bg-slate-50">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                            <FileText className="h-6 w-6 text-slate-500" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-brand-primary">{appt.title}</h3>
                            <p className="text-sm text-slate-500">
                              {appt.provider} • {appt.specialty}
                            </p>
                            <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                              <span className="flex items-center gap-1">
                                <CalendarIcon className="h-3.5 w-3.5" /> {appt.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {appt.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:shrink-0">
                          <AskMindyLink
                            message={`Please summarize the key outcomes from "${appt.title}" (${appt.date}). Are there any next steps?`}
                            label="Ask Mindy"
                          />
                          <Button variant="outline" className="rounded-full bg-transparent">
                            <FileText className="mr-2 h-4 w-4" /> View Summary
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}
