"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import { AskMindyLink } from "@/components/ask-mindy-link"

export default function HealthProfileComingSoon() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <Card className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="grid md:grid-cols-2">
          {/* Left: Message */}
          <div className="relative p-6 md:p-8">
            <CardHeader className="p-0 space-y-3">
              <div className="flex items-center gap-2">
                <Badge className="bg-brand-neutral-light text-brand-primary border-brand-neutral-light">
                  Coming soon
                </Badge>
                <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
              </div>
              <CardTitle className="text-2xl text-brand-primary">Health Profile & Digital Twin</CardTitle>
              <CardDescription>
                A consolidated view of vitals, cognition, and lifestyle trends — with a personalized Digital Twin to
                surface insights and next steps.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0 mt-5 space-y-3">
              <div className="rounded-xl border border-brand-neutral-light bg-gradient-to-b from-white to-brand-neutral-light/50 p-4">
                <p className="text-sm text-brand-primary">
                  We’re putting the finishing touches on this experience. You’ll soon be able to explore trends and
                  receive proactive suggestions tailored to your plan.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <AskMindyLink
                    mode="button"
                    text="What will this include?"
                    buttonVariant="outline"
                    message="What features are planned for the Health Profile & Digital Twin, and how will it help us make decisions?"
                  />
                  <Button variant="ghost" className="rounded-pill text-brand-secondary hover:bg-brand-secondary/10">
                    Notify me when ready
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>

          {/* Right: Brand visual (use provided Source URL) */}
          <div className="relative h-48 md:h-auto">
            <img
              src="/images/design-mode/mvh_A_female_doctor_sitting_with_an_older_patient._Smiling._Loo_a0b1142d-a94e-4dd5-a2cd-324e4235e5c4.png.jpeg"
              alt="A clinician and an older adult smiling in front of a colorful geometric backdrop"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Subtle wash for harmony with brand palette */}
            <div className="absolute inset-0 bg-white/10 mix-blend-normal" aria-hidden="true" />
          </div>
        </div>
      </Card>
    </div>
  )
}
