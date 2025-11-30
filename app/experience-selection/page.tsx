import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HeartHandshake, User2, ArrowRight, Check } from "lucide-react"

export default function ExperienceSelectionPage() {
  return (
    <div className="w-full lg:grid lg:min-h-[100vh] lg:grid-cols-2 xl:min-h-[100vh] bg-brand-neutral-lighter">
      {/* Brand panel — mirrors login aesthetics */}
      <aside className="relative hidden lg:flex items-center justify-center p-10 bg-brand-primary">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          <div className="absolute -top-24 -left-24 size-[360px] rounded-full bg-white" />
          <div className="absolute -bottom-20 -right-28 size-[420px] rounded-full bg-white" />
        </div>

        <div className="relative z-10 max-w-md text-white space-y-6">
          <img src="/images/design-mode/Logo%20green%402x.png" alt="Mindspan" className="h-7 w-auto" />
          <h1 className="text-3xl leading-tight">Choose how you’d like to continue.</h1>
          <ul className="space-y-3 text-brand-soft-white">
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-white">
                <Check className="h-4 w-4" />
              </span>
              Seamless management for caregivers and patients.
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-white">
                <Check className="h-4 w-4" />
              </span>
              Stay aligned with appointments and assessments.
            </li>
          </ul>
        </div>
      </aside>

      {/* Hero image with overlaid selection card */}
      <section className="relative flex items-center justify-center py-10 px-4 bg-brand-primary-light">
        <Card className="w-full max-w-md rounded-xl bg-white">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-brand-primary font-sans font-medium">Select your experience</CardTitle>
            <CardDescription className="text-muted-foreground">
              You can switch later from the dashboard menu.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-4">
            {/* Caregiver option */}
            <Link href="/caregiver" aria-label="Manage care for Michael">
              <div className="group rounded-lg border bg-white p-4 transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-neutral-light p-2">
                    <HeartHandshake className="h-5 w-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-brand-primary">Manage Care for Michael</h3>
                    <p className="text-sm text-muted-foreground">
                      View Michael’s dashboard, appointments, assessments, and care plan.
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-brand-gray transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>

            {/* Personal option */}
            <Link href="/personal" aria-label="View your plan, Sarah">
              <div className="group rounded-lg border bg-white p-4 transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-brand-neutral-light p-2">
                    <User2 className="h-5 w-5 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-brand-primary">View Your Plan, Sarah</h3>
                    <p className="text-sm text-muted-foreground">
                      Explore your personal wellness plan and recommended next steps.
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-brand-gray transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>

            <p className="text-xs text-muted-foreground text-center">
              Having trouble deciding? You can always switch in the app.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
