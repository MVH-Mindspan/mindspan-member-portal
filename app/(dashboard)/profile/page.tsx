"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Key,
  Users,
  FileText,
  ExternalLink,
  Heart,
  Settings,
  HelpCircle,
} from "lucide-react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"

export default function ProfilePage() {
  const displayName = "Sarah C."
  const avatarUrl: string | undefined = undefined
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <PageHeader
        title="Profile Settings"
        description="Manage your account information, connected accounts, and privacy preferences."
      />

      <div className="grid gap-6">
        {/* Section 1: Basic Info & Contact Details, Password Reset */}
        <Card className="rounded-xl bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Basic Information</CardTitle>
                <CardDescription>Update your personal details and contact information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Photo */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20 bg-accent text-white ring-2 ring-border">
                <AvatarImage src={avatarUrl ?? ""} alt={displayName} className="bg-accent" />
                <AvatarFallback className="bg-accent text-white text-lg">{initials}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <p className="text-sm font-medium">Profile Photo</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                    Change Photo
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-lg text-muted-foreground">
                    Remove
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            {/* Contact Information */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="Sarah" className="bg-muted/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Chen" className="bg-muted/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue="sarah.care@example.com" className="bg-muted/50 pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="bg-muted/50 pl-10" />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="address"
                    defaultValue="123 Main Street, San Francisco, CA 94102"
                    className="bg-muted/50 pl-10"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Password Reset */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Key className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h3 className="font-medium">Password & Security</h3>
                  <p className="text-sm text-muted-foreground">Manage your account security settings</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="rounded-lg bg-transparent">
                  <Shield className="mr-2 h-4 w-4" />
                  Change Password
                </Button>
                <Button variant="ghost" className="rounded-lg text-muted-foreground">
                  Enable Two-Factor Authentication
                </Button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" className="rounded-lg">
                Cancel
              </Button>
              <Button className="rounded-lg bg-primary hover:bg-primary/90">Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Connected Accounts */}
        <Card className="rounded-xl bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Connected Accounts</CardTitle>
                <CardDescription>Manage your care connections and authorized access</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current Connection */}
            <div className="rounded-lg border bg-muted/20 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 bg-primary text-white">
                    <AvatarFallback className="bg-primary text-white">MC</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Michael Chen</p>
                    <p className="text-sm text-muted-foreground">Care recipient • Connected since March 2025</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-success/10 text-success border-success/20">
                    <Heart className="mr-1 h-3 w-3" />
                    Active
                  </Badge>
                  <Button variant="ghost" size="sm" className="rounded-lg">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="mt-3 text-sm text-muted-foreground">
                You have full access to Michael's care plan, appointments, and health records as his primary caregiver.
              </div>
            </div>

            <Separator />

            {/* Add New Connection */}
            <div className="space-y-4">
              <h3 className="font-medium">Add New Connection</h3>
              <p className="text-sm text-muted-foreground">
                To connect with additional care recipients or authorize family members to access your information,
                please contact our support team.
              </p>
              <div className="rounded-lg border bg-muted/20 p-4">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Connection Requests</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Our team will help you securely connect with new care recipients or authorize family members.
                      We'll guide you through the verification process to ensure proper access permissions.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                        <Link href="mailto:support@mindspan.com?subject=Connection Request">
                          <Mail className="mr-2 h-4 w-4" />
                          Email Support
                        </Link>
                      </Button>
                      <AskMindyLink
                        message="I'd like to add a new connection to my account. Can you help me understand the process for connecting with additional care recipients or authorizing family members?"
                        mode="button"
                        text="Ask Mindy"
                        buttonVariant="ghost"
                        buttonSize="sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 3: Legal & Privacy */}
        <Card className="rounded-xl bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Legal & Privacy</CardTitle>
                <CardDescription>Review terms, consent, and privacy policies</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Terms and Conditions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Terms and Conditions</p>
                    <p className="text-sm text-muted-foreground">Last updated: January 2025</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Privacy Policy</p>
                    <p className="text-sm text-muted-foreground">HIPAA-compliant data handling</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Implied Consent Agreement</p>
                    <p className="text-sm text-muted-foreground">Caregiver authorization and responsibilities</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>
            </div>

            <Separator />

            {/* Consent Status */}
            <div className="space-y-4">
              <h3 className="font-medium">Consent Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-success/5 border border-success/20">
                  <div>
                    <p className="font-medium text-sm text-success">Data Processing Consent</p>
                    <p className="text-xs text-muted-foreground">Agreed on March 15, 2025</p>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-success/5 border border-success/20">
                  <div>
                    <p className="font-medium text-sm text-success">Caregiver Authorization</p>
                    <p className="text-xs text-muted-foreground">Authorized by Michael Chen on March 15, 2025</p>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20">Active</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Support */}
        <Card className="rounded-xl bg-white shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-info/10">
                <HelpCircle className="h-5 w-5 text-info" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">Support & Help</CardTitle>
                <CardDescription>Get assistance with your account and care management</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Contact Support */}
            <div className="rounded-lg border bg-gradient-to-r from-primary/5 to-accent/5 p-6">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-lg">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mt-1 mb-4">
                    Our support team is here to help with any questions about your account, care management, or
                    technical issues.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="rounded-lg bg-primary hover:bg-primary/90">
                      <Link href="mailto:support@mindspan.com">
                        <Mail className="mr-2 h-4 w-4" />
                        Email Support
                      </Link>
                    </Button>
                    <Button variant="outline" className="rounded-lg bg-transparent">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Support
                    </Button>
                    <AskMindyLink
                      message="I need help with my profile settings and account management. Can you guide me through the available options?"
                      mode="button"
                      text="Ask Mindy"
                      buttonVariant="ghost"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Help Links */}
            <div className="space-y-4">
              <h3 className="font-medium">Quick Help</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Button variant="ghost" className="justify-start h-auto p-4 rounded-lg border" asChild>
                  <Link href="/help/getting-started">
                    <div className="text-left">
                      <p className="font-medium">Getting Started Guide</p>
                      <p className="text-sm text-muted-foreground">Learn the basics of using Mindspan</p>
                    </div>
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start h-auto p-4 rounded-lg border" asChild>
                  <Link href="/help/caregiver-resources">
                    <div className="text-left">
                      <p className="font-medium">Caregiver Resources</p>
                      <p className="text-sm text-muted-foreground">Tips and tools for effective caregiving</p>
                    </div>
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start h-auto p-4 rounded-lg border" asChild>
                  <Link href="/help/privacy-security">
                    <div className="text-left">
                      <p className="font-medium">Privacy & Security</p>
                      <p className="text-sm text-muted-foreground">Understanding data protection</p>
                    </div>
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start h-auto p-4 rounded-lg border" asChild>
                  <Link href="/help/troubleshooting">
                    <div className="text-left">
                      <p className="font-medium">Troubleshooting</p>
                      <p className="text-sm text-muted-foreground">Common issues and solutions</p>
                    </div>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Support Hours */}
            <div className="rounded-lg bg-muted/30 p-4">
              <h4 className="font-medium mb-2">Support Hours</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Monday - Friday: 8:00 AM - 8:00 PM PST</p>
                <p>Saturday - Sunday: 10:00 AM - 6:00 PM PST</p>
                <p className="mt-2 text-xs">Emergency support available 24/7 for urgent care situations</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
