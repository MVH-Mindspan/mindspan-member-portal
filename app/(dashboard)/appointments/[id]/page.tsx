"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Calendar,
  Share2,
  Edit3,
  Navigation,
  Building2,
  Home,
  Laptop,
  User,
  FileText,
  AlertCircle,
  Copy,
  ExternalLink,
  Car,
  Bus,
  FootprintsIcon as Walking,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

function LoadingState() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary mx-auto mb-4"></div>
        <p className="text-brand-gray">Loading appointment details...</p>
      </div>
    </div>
  )
}

// Mock appointment data - in real app this would come from API
const appointmentData = {
  "neurology-followup": {
    id: "neurology-followup",
    title: "Neurology Follow-up & MoCA",
    date: "Aug 20, 2025",
    time: "10:00 AM - 11:30 AM",
    status: "upcoming",
    visitType: "clinic",
    description: "Review progression with Dr. Jane Smith at the Memory Clinic.",
    provider: {
      name: "Dr. Jane Smith",
      title: "Neurologist",
      phone: "(555) 123-4567",
      email: "j.smith@memoryclinic.com",
    },
    location: {
      name: "Memory Care Clinic",
      address: "123 Healthcare Blvd, Suite 200",
      city: "San Francisco, CA 94102",
      coordinates: { lat: 37.7749, lng: -122.4194 },
      parking: "Free parking available in the main lot",
      accessibility: "Wheelchair accessible entrance on ground floor",
    },
    preparation: [
      "Bring current medication list",
      "Bring previous test results",
      "Prepare list of questions or concerns",
      "Arrive 15 minutes early for check-in",
    ],
    notes: "This is a follow-up to assess cognitive changes and review MoCA test results.",
  },
  "home-safety": {
    id: "home-safety",
    title: "Home-safety Assessment",
    date: "Sep 05, 2025",
    time: "2:00 PM - 4:00 PM",
    status: "upcoming",
    visitType: "home",
    description: "An occupational therapist will visit to evaluate fall risks.",
    provider: {
      name: "Maria Rodriguez, OTR/L",
      title: "Occupational Therapist",
      phone: "(555) 987-6543",
      email: "m.rodriguez@homehealthcare.com",
    },
    location: {
      name: "Patient's Home",
      address: "456 Residential St",
      city: "San Francisco, CA 94110",
      coordinates: { lat: 37.7849, lng: -122.4094 },
    },
    preparation: [
      "Ensure all areas of home are accessible",
      "Have recent fall incidents documented",
      "Prepare list of mobility concerns",
      "Have emergency contact information ready",
    ],
    notes: "Comprehensive evaluation of home environment for safety modifications.",
  },
  "telehealth-checkin": {
    id: "telehealth-checkin",
    title: "Telehealth Check-in",
    date: "Sep 10, 2025",
    time: "11:00 AM - 11:30 AM",
    status: "upcoming",
    visitType: "online",
    description: "Quick check-in with the care team via video call.",
    provider: {
      name: "Sarah Johnson, RN",
      title: "Care Coordinator",
      phone: "(555) 456-7890",
      email: "s.johnson@mindspan.com",
    },
    meetingLink: "https://meet.mindspan.com/room/patient-checkin-123",
    preparation: [
      "Test your camera and microphone",
      "Have medication list ready",
      "Prepare any questions or concerns",
      "Ensure stable internet connection",
    ],
    notes: "Regular check-in to monitor progress and address any immediate concerns.",
  },
}

function getStaticMapUrl(lat: number, lng: number) {
  const size = "400x300"
  const zoom = 15
  return `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=${zoom}&size=${size}&maptype=mapnik&markers=${lat},${lng},lightblue1`
}

function getDirectionsUrl(lat: number, lng: number, address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(address)}`
}

export default function AppointmentDetailsPage() {
  const params = useParams()
  const { toast } = useToast()
  const [shareDialogOpen, setShareDialogOpen] = useState(false)
  const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [appointmentId, setAppointmentId] = useState<string | null>(null)

  const askMindy = (message: string) => {
    window.dispatchEvent(
      new CustomEvent("openMindyChat", {
        detail: { message },
      }),
    )
  }

  useEffect(() => {
    if (params?.id) {
      setAppointmentId(params.id as string)
      setIsLoading(false)
    }
  }, [params])

  if (isLoading || !appointmentId) {
    return <LoadingState />
  }

  const appointment = appointmentData[appointmentId as keyof typeof appointmentData]

  if (!appointment) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-brand-primary mb-2">Appointment Not Found</h2>
          <p className="text-brand-gray mb-4">The appointment you're looking for doesn't exist.</p>
          <Link href="/caregiver">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleShare = async (method: string) => {
    const shareText = `${appointment.title} - ${appointment.date} at ${appointment.time}`
    const shareUrl = window.location.href

    if (method === "copy") {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
        toast({ title: "Copied to clipboard", description: "Appointment details copied successfully." })
      } catch (err) {
        toast({ title: "Copy failed", description: "Please try again.", variant: "destructive" })
      }
    } else if (method === "email") {
      const subject = encodeURIComponent(`Appointment: ${appointment.title}`)
      const body = encodeURIComponent(`${shareText}\n\nView details: ${shareUrl}`)
      window.open(`mailto:?subject=${subject}&body=${body}`)
    }
    setShareDialogOpen(false)
  }

  const handleReschedule = () => {
    toast({ title: "Reschedule request sent", description: "We'll contact you within 24 hours to confirm new time." })
    setRescheduleDialogOpen(false)
  }

  return (
    <>
      <PageHeader
        title={appointment.title}
        description={`${appointment.date} • ${appointment.time}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/caregiver" },
          { label: "Appointment Details", href: "#" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appointment Overview */}
          <Card className="rounded-xl bg-white">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10">
                    {appointment.visitType === "clinic" && <Building2 className="h-6 w-6 text-brand-primary" />}
                    {appointment.visitType === "home" && <Home className="h-6 w-6 text-brand-primary" />}
                    {appointment.visitType === "online" && <Laptop className="h-6 w-6 text-brand-primary" />}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{appointment.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {appointment.visitType === "clinic" && "In-clinic"}
                        {appointment.visitType === "home" && "Home Visit"}
                        {appointment.visitType === "online" && "Online"}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {appointment.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Share Appointment</DialogTitle>
                        <DialogDescription>Share this appointment with family members or caregivers.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3">
                        <Button
                          variant="outline"
                          className="w-full justify-start bg-transparent"
                          onClick={() => handleShare("copy")}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy link and details
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start bg-transparent"
                          onClick={() => handleShare("email")}
                        >
                          <Mail className="h-4 w-4 mr-2" />
                          Share via email
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={rescheduleDialogOpen} onOpenChange={setRescheduleDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Edit3 className="h-4 w-4 mr-2" />
                        Reschedule
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Request Reschedule</DialogTitle>
                        <DialogDescription>
                          Let us know your preferred times and we'll contact you to confirm.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="reason">Reason for rescheduling</Label>
                          <Textarea id="reason" placeholder="Optional: Let us know why you need to reschedule" />
                        </div>
                        <div>
                          <Label htmlFor="preferred-times">Preferred alternative times</Label>
                          <Textarea
                            id="preferred-times"
                            placeholder="e.g., Weekday mornings, Tuesday afternoons, etc."
                          />
                        </div>
                        <Button onClick={handleReschedule} className="w-full">
                          Submit Reschedule Request
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-brand-gray">
                <Clock className="h-4 w-4" />
                <span>
                  {appointment.date} • {appointment.time}
                </span>
              </div>
              <p className="text-brand-gray">{appointment.description}</p>
              {appointment.notes && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-blue-800">{appointment.notes}</p>
                  </div>
                </div>
              )}

              {appointmentId === "neurology-followup" && (
                <div className="space-y-3 pt-2 border-t border-brand-neutral-light">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
                    <p className="text-sm font-medium text-brand-primary">Ask Mindy about your neurology visit</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => askMindy("What should I expect during my neurology follow-up appointment?")}
                      className="inline-flex items-center rounded-full bg-brand-neutral-light/50 px-3 py-1.5 text-xs font-medium text-brand-primary ring-1 ring-brand-neutral-light hover:bg-brand-neutral-light hover:ring-brand-primary/20 transition-all duration-200"
                    >
                      What to expect during my visit
                    </button>
                    <button
                      onClick={() => askMindy("How should I prepare for my MoCA assessment?")}
                      className="inline-flex items-center rounded-full bg-brand-neutral-light/50 px-3 py-1.5 text-xs font-medium text-brand-primary ring-1 ring-brand-neutral-light hover:bg-brand-neutral-light hover:ring-brand-primary/20 transition-all duration-200"
                    >
                      How to prepare for MoCA test
                    </button>
                    <button
                      onClick={() => askMindy("What questions should I ask my neurologist about my cognitive health?")}
                      className="inline-flex items-center rounded-full bg-brand-neutral-light/50 px-3 py-1.5 text-xs font-medium text-brand-primary ring-1 ring-brand-neutral-light hover:bg-brand-neutral-light hover:ring-brand-primary/20 transition-all duration-200"
                    >
                      Questions for my neurologist
                    </button>
                    <button
                      onClick={() => askMindy("Help me understand what MoCA test scores mean")}
                      className="inline-flex items-center rounded-full bg-brand-neutral-light/50 px-3 py-1.5 text-xs font-medium text-brand-primary ring-1 ring-brand-neutral-light hover:bg-brand-neutral-light hover:ring-brand-primary/20 transition-all duration-200"
                    >
                      Understanding MoCA scores
                    </button>
                    <button
                      onClick={() => askMindy("What symptoms should I track before my neurology appointment?")}
                      className="inline-flex items-center rounded-full bg-brand-neutral-light/50 px-3 py-1.5 text-xs font-medium text-brand-primary ring-1 ring-brand-neutral-light hover:bg-brand-neutral-light hover:ring-brand-primary/20 transition-all duration-200"
                    >
                      Symptoms to track
                    </button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Location & Directions */}
          {appointment.location && (
            <Card className="rounded-xl bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location & Directions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-brand-primary">{appointment.location.name}</h4>
                  <p className="text-sm text-brand-gray">
                    {appointment.location.address}
                    <br />
                    {appointment.location.city}
                  </p>
                </div>

                {/* Static Map */}
                <div className="rounded-lg overflow-hidden border">
                  <img
                    src={
                      getStaticMapUrl(appointment.location.coordinates.lat, appointment.location.coordinates.lng) ||
                      "/placeholder.svg" ||
                      "/placeholder.svg" ||
                      "/placeholder.svg" ||
                      "/placeholder.svg"
                    }
                    alt={`Map showing ${appointment.location.name}`}
                    className="w-full h-48 object-cover"
                  />
                </div>

                {/* Direction Options */}
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      window.open(
                        getDirectionsUrl(
                          appointment.location.coordinates.lat,
                          appointment.location.coordinates.lng,
                          appointment.location.address,
                        ),
                        "_blank",
                      )
                    }
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button variant="outline" size="sm">
                    <Car className="h-4 w-4 mr-2" />
                    Driving
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bus className="h-4 w-4 mr-2" />
                    Transit
                  </Button>
                  <Button variant="outline" size="sm">
                    <Walking className="h-4 w-4 mr-2" />
                    Walking
                  </Button>
                </div>

                {/* Additional Location Info */}
                {(appointment.location.parking || appointment.location.accessibility) && (
                  <div className="space-y-2 pt-2 border-t">
                    {appointment.location.parking && (
                      <div className="flex items-start gap-2">
                        <Car className="h-4 w-4 text-brand-gray mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-brand-gray">{appointment.location.parking}</p>
                      </div>
                    )}
                    {appointment.location.accessibility && (
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-brand-gray mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-brand-gray">{appointment.location.accessibility}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Online Meeting */}
          {appointment.visitType === "online" && appointment.meetingLink && (
            <Card className="rounded-xl bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Laptop className="h-5 w-5" />
                  Video Call Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-green-800">Meeting Link Ready</p>
                      <p className="text-sm text-green-700">Join the call 5 minutes before your appointment</p>
                    </div>
                    <Button
                      onClick={() => window.open(appointment.meetingLink, "_blank")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Join Call
                    </Button>
                  </div>
                </div>
                <div className="text-sm text-brand-gray">
                  <p className="font-medium mb-2">Technical Requirements:</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Stable internet connection</li>
                    <li>Camera and microphone enabled</li>
                    <li>Updated web browser (Chrome, Firefox, Safari)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Preparation */}
          <Card className="rounded-xl bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                How to Prepare
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {appointment.preparation.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-primary mt-2 flex-shrink-0" />
                    <span className="text-sm text-brand-gray">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Provider Info */}
          <Card className="rounded-xl bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Provider
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-brand-primary">{appointment.provider.name}</h4>
                <p className="text-sm text-brand-gray">{appointment.provider.title}</p>
              </div>
              <Separator />
              <div className="space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start bg-transparent"
                  onClick={() => window.open(`tel:${appointment.provider.phone}`)}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  {appointment.provider.phone}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start bg-transparent"
                  onClick={() => window.open(`mailto:${appointment.provider.email}`)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="rounded-xl bg-white">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Calendar className="h-4 w-4 mr-2" />
                Add to Calendar
              </Button>
              <AskMindyLink
                message={`I have questions about my upcoming "${appointment.title}" appointment on ${appointment.date}. What should I expect and how should I prepare?`}
                label="Ask Mindy about this appointment"
                mode="button"
                buttonVariant="outline"
                text="Ask Mindy"
                className="w-full justify-start"
              />
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <FileText className="h-4 w-4 mr-2" />
                View Related Records
              </Button>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="rounded-xl bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-red-700 mb-3">
                If you need to cancel or have urgent questions about this appointment:
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-red-300 text-red-700 hover:bg-red-100 bg-transparent"
                onClick={() => window.open("tel:(555) 123-4567")}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call (555) 123-4567
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
