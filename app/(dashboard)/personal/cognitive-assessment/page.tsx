"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, TrendingUp, Calendar, FileText, Sparkles, Play, Info } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useEmptyStates } from "@/components/developer-toggle"
import { CognitiveAssessmentEmptyState } from "@/components/empty-states"

const assessmentInfo = {
  type: "Montreal Cognitive Assessment (MoCA)",
  duration: "15-20 minutes",
  frequency: "Every 6 months",
  nextDue: "Sep 15, 2025",
  lastCompleted: "Mar 15, 2025",
  lastScore: "28/30 (Normal)",
  status: "due_soon",
}

const preparationTips = [
  {
    category: "Physical Preparation",
    tips: [
      "Get a good night's sleep before the assessment",
      "Eat a light meal 1-2 hours before",
      "Bring your glasses or hearing aids if needed",
      "Arrive 10 minutes early to settle in",
    ],
  },
  {
    category: "Mental Preparation",
    tips: [
      "Try to relax - this is a routine screening",
      "Don't study or practice specific tasks",
      "Remember this helps track your cognitive health",
      "It's normal to find some tasks challenging",
    ],
  },
  {
    category: "What to Expect",
    tips: [
      "Drawing and copying shapes",
      "Remembering lists of words",
      "Simple math and attention tasks",
      "Questions about current date and location",
    ],
  },
]

const previousResults = [
  {
    date: "Mar 15, 2025",
    score: "28/30",
    interpretation: "Normal cognitive function",
    notes: "Excellent performance across all domains. Continue current lifestyle habits.",
  },
  {
    date: "Sep 12, 2024",
    score: "27/30",
    interpretation: "Normal cognitive function",
    notes: "Slight improvement in memory domain. Brain training exercises showing benefit.",
  },
  {
    date: "Mar 8, 2024",
    score: "26/30",
    interpretation: "Normal cognitive function",
    notes: "Baseline assessment. All domains within normal range for age and education.",
  },
]

export default function CognitiveAssessmentPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <>
      <PageHeader
        title="Cognitive Assessment (MoCA)"
        description="Monitor your cognitive health with regular preventive screenings."
      />

      <div className="grid gap-6">
        {showEmptyStates || previousResults.length === 0 ? (
          <CognitiveAssessmentEmptyState />
        ) : (
          <>
            {/* Assessment Status */}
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
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-yellow-500 text-white">Due Soon</Badge>
                        <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
                      </div>
                      <CardTitle className="text-2xl">{assessmentInfo.type}</CardTitle>
                      <CardDescription className="text-white/85">
                        {assessmentInfo.frequency} screening • {assessmentInfo.duration}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="p-0 mt-4 space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-white/70" />
                          <span className="text-sm text-white/70">Next Assessment:</span>
                          <span className="font-medium text-white">{assessmentInfo.nextDue}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-300" />
                          <span className="text-sm text-white/70">Last Completed:</span>
                          <span className="font-medium text-white">{assessmentInfo.lastCompleted}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-300" />
                          <span className="text-sm text-white/70">Last Score:</span>
                          <span className="font-medium text-green-300">{assessmentInfo.lastScore}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <Button className="bg-green-600 hover:bg-green-700 text-white">
                          <Play className="mr-2 h-4 w-4" />
                          Start Assessment
                        </Button>
                        <AskMindyLink
                          message="I'm about to take my 6-month cognitive assessment. What should I expect, and how can I prepare while managing my caregiving stress?"
                          label="Ask Mindy"
                        />
                      </div>
                    </CardContent>
                  </div>
                </div>

                {/* Right: imagery */}
                <div className="relative h-56 md:h-full">
                  <img
                    src="/images/experience-hero.jpg"
                    alt="Personal wellness journey"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </Card>

            {/* Preparation Guide */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-brand-primary">
                  <Info className="h-5 w-5" />
                  How to Prepare
                </CardTitle>
                <CardDescription>Tips to ensure accurate results on your cognitive assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {preparationTips.map((category, index) => (
                    <div key={index} className="space-y-3">
                      <h4 className="font-medium text-brand-primary">{category.category}</h4>
                      <ul className="space-y-2">
                        {category.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="text-sm text-brand-gray flex items-start gap-2">
                            <CheckCircle2 className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    <span className="font-medium text-brand-primary">Special Considerations for Caregivers</span>
                  </div>
                  <p className="text-sm text-brand-gray mb-3">
                    As a caregiver, you may experience stress that could affect your performance. Here's what to keep in
                    mind:
                  </p>
                  <ul className="text-sm text-brand-gray space-y-1">
                    <li>• Caregiving stress is normal and won't necessarily affect your results</li>
                    <li>• Let the assessor know if you're particularly stressed or tired</li>
                    <li>• Remember this is about tracking changes over time, not a single score</li>
                    <li>• Your results help ensure you can continue providing excellent care</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Previous Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-brand-primary">
                  <FileText className="h-5 w-5" />
                  Previous Results
                </CardTitle>
                <CardDescription>Your cognitive assessment history and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {previousResults.map((result, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-brand-gray" />
                          <span className="font-medium text-brand-primary">{result.date}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-600">{result.score}</div>
                          <div className="text-sm text-brand-gray">{result.interpretation}</div>
                        </div>
                      </div>
                      <p className="text-sm text-brand-gray">{result.notes}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center">
                  <Button variant="outline" className="bg-transparent">
                    <FileText className="mr-2 h-4 w-4" />
                    Download Full Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </>
  )
}
