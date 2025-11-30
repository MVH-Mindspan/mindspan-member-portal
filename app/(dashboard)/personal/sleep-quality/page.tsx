"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Moon, TrendingDown, Heart, Star, AlertCircle, CheckCircle2 } from "lucide-react"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useState } from "react"
import { useEmptyStates } from "@/components/developer-toggle"
import { SleepQualityEmptyState } from "@/components/empty-states"

const sleepData = {
  weeklyAverage: 6.8,
  monthlyAverage: 7.1,
  trend: "declining",
  lastReported: "2 days ago",
  weeklyGoal: 7.5,
  progress: (6.8 / 7.5) * 100,
}

const recentEntries = [
  { date: "Aug 17", quality: 7, factors: ["good_day", "meditation"] },
  { date: "Aug 16", quality: 5, factors: ["anxiety", "late_worry"] },
  { date: "Aug 15", quality: 8, factors: ["support_group", "relaxed"] },
  { date: "Aug 14", quality: 6, factors: ["caregiving_stress"] },
  { date: "Aug 13", quality: 4, factors: ["medical_appointment", "worry"] },
  { date: "Aug 12", quality: 7, factors: ["good_day"] },
  { date: "Aug 11", quality: 6, factors: ["tired"] },
]

const contributingFactors = [
  {
    factor: "Caregiving Worry",
    frequency: "Often (5/7 nights)",
    impact: "High",
    description: "Late-night concerns about Michael's wellbeing",
    interventions: ["Evening Mindfulness Sessions", "Worry Time Technique", "Caregiver Support Group"],
  },
  {
    factor: "Medical Appointment Anxiety",
    frequency: "Sometimes (2/7 nights)",
    impact: "High",
    description: "Anxiety before important medical visits",
    interventions: ["Care Coordination Support", "Appointment Prep Checklist", "Relaxation Techniques"],
  },
  {
    factor: "Physical Exhaustion",
    frequency: "Often (4/7 nights)",
    impact: "Medium",
    description: "Physical fatigue from daily caregiving tasks",
    interventions: ["Respite Care Services", "Energy Management Coaching", "Sleep Hygiene Program"],
  },
]

const interventions = [
  {
    title: "Evening Mindfulness Sessions",
    description: "10-minute guided meditations designed for caregivers before bedtime",
    match: "95%",
    type: "Digital Program",
    timeCommitment: "10 min/day",
  },
  {
    title: "Caregiver Support Group",
    description: "Weekly virtual meetings to share experiences and reduce isolation",
    match: "88%",
    type: "Community Support",
    timeCommitment: "90 min/week",
  },
  {
    title: "Worry Time Technique",
    description: "Structured approach to managing nighttime anxiety and racing thoughts",
    match: "92%",
    type: "Self-Help Strategy",
    timeCommitment: "15 min/day",
  },
  {
    title: "Respite Care Coordination",
    description: "Professional assistance to give you regular breaks from caregiving",
    match: "85%",
    type: "Professional Service",
    timeCommitment: "As needed",
  },
]

export default function SleepQualityPage() {
  const showEmptyStates = useEmptyStates()
  const [reportingPeriod, setReportingPeriod] = useState<"night" | "week" | "month" | null>(null)
  const [selectedQuality, setSelectedQuality] = useState<number | null>(null)
  const [selectedFactors, setSelectedFactors] = useState<string[]>([])
  const [hasReported, setHasReported] = useState(false)

  const qualityLabels = {
    1: "Very Poor",
    2: "Poor",
    3: "Fair",
    4: "Good",
    5: "Excellent",
  }

  const commonFactors = [
    "Worried about Michael",
    "Medical appointment stress",
    "Physical exhaustion",
    "Couldn't turn off thoughts",
    "Interrupted sleep",
    "Pain or discomfort",
    "Good day overall",
    "Used relaxation techniques",
    "Support group meeting",
    "Respite care received",
  ]

  const handleReport = () => {
    setHasReported(true)
  }

  const resetReport = () => {
    setHasReported(false)
    setReportingPeriod(null)
    setSelectedQuality(null)
    setSelectedFactors([])
  }

  if (showEmptyStates || recentEntries.length === 0) {
    return <SleepQualityEmptyState />
  }

  return (
    <>
      {/* Simple Header */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
            <Moon className="h-6 w-6 text-brand-primary" />
          </div>
          <div>
            <h1 className="text-2xl text-brand-primary">Sleep Quality Tracking</h1>
            <p className="text-brand-gray">Monitor your rest to support your caregiving journey</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-brand-primary">{sleepData.weeklyAverage}/10</div>
            <div className="text-sm text-brand-gray">Weekly Average</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-brand-primary">{sleepData.monthlyAverage}/10</div>
            <div className="text-sm text-brand-gray">Monthly Average</div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-amber-600" />
              <span className="text-sm text-amber-700">Needs attention</span>
            </div>
            <div className="text-sm text-brand-gray mt-1">Recent trend</div>
          </div>
        </div>
      </div>

      {!hasReported ? (
        /* Sleep Reporting Flow */
        <Card>
          <CardHeader>
            <CardTitle className="text-brand-primary">Report Your Sleep Quality</CardTitle>
            <CardDescription>Choose the time period you'd like to report on</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Period Selection */}
            {!reportingPeriod && (
              <div>
                <label className="text-sm font-medium text-brand-primary mb-3 block">
                  What would you like to report?
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { key: "night", label: "Last Night's Sleep", desc: "How did you sleep last night?" },
                    { key: "week", label: "This Week's Sleep", desc: "Overall sleep quality this week" },
                    { key: "month", label: "This Month's Sleep", desc: "General sleep patterns this month" },
                  ].map((period) => (
                    <button
                      key={period.key}
                      onClick={() => setReportingPeriod(period.key as "night" | "week" | "month")}
                      className="p-4 text-left rounded-lg border-2 border-gray-200 hover:border-brand-secondary transition-all"
                    >
                      <div className="font-medium text-brand-primary">{period.label}</div>
                      <div className="text-sm text-brand-gray mt-1">{period.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quality Rating */}
            {reportingPeriod && !selectedQuality && (
              <div>
                <label className="text-sm font-medium text-brand-primary mb-3 block">
                  Rate your sleep quality for{" "}
                  {reportingPeriod === "night" ? "last night" : reportingPeriod === "week" ? "this week" : "this month"}{" "}
                  (1 = Very Poor, 5 = Excellent)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSelectedQuality(rating)}
                      className="flex-1 p-4 rounded-lg border-2 border-gray-200 hover:border-brand-secondary transition-all"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Star className="h-6 w-6 text-gray-400" />
                        <span className="text-xs font-medium">{rating}</span>
                        <span className="text-xs text-gray-600">{qualityLabels[rating]}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Contributing Factors */}
            {selectedQuality && (
              <div>
                <label className="text-sm font-medium text-brand-primary mb-3 block">
                  What factors affected your sleep? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {commonFactors.map((factor) => (
                    <button
                      key={factor}
                      onClick={() => {
                        setSelectedFactors((prev) =>
                          prev.includes(factor) ? prev.filter((f) => f !== factor) : [...prev, factor],
                        )
                      }}
                      className={`p-3 text-left rounded-lg border transition-all ${
                        selectedFactors.includes(factor)
                          ? "border-brand-secondary bg-brand-secondary/10 text-brand-primary"
                          : "border-gray-200 hover:border-brand-secondary/50"
                      }`}
                    >
                      <span className="text-sm">{factor}</span>
                    </button>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button className="bg-brand-secondary hover:bg-brand-secondary/90" onClick={handleReport}>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Submit Sleep Report
                  </Button>
                  <Button variant="outline" onClick={resetReport}>
                    Start Over
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        /* Results and Recommendations */
        <div className="space-y-6">
          {/* Thank You & Summary */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
                <h3 className="font-medium text-brand-primary">Sleep Report Submitted</h3>
              </div>
              <p className="text-sm text-brand-gray mb-4">
                Thank you for reporting your {reportingPeriod} sleep quality of {selectedQuality}/5 (
                {qualityLabels[selectedQuality]}).
                {selectedFactors.length > 0 && ` You identified ${selectedFactors.length} contributing factors.`}
              </p>
              <Button variant="outline" size="sm" onClick={resetReport}>
                Report Another Period
              </Button>
            </CardContent>
          </Card>

          {/* Sleep Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="text-brand-primary">Your Sleep Trends</CardTitle>
              <CardDescription>Based on your recent reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    <div>
                      <div className="font-medium text-brand-primary">Sleep Quality Declining</div>
                      <div className="text-sm text-brand-gray">Your average has dropped from 7.8 to 6.8 this week</div>
                    </div>
                  </div>
                  <TrendingDown className="h-5 w-5 text-yellow-600" />
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {recentEntries.map((entry, index) => (
                    <div key={index} className="text-center">
                      <div className="text-xs text-brand-gray mb-1">{entry.date}</div>
                      <div
                        className={`w-full h-12 rounded flex items-center justify-center text-white font-medium ${
                          entry.quality >= 7 ? "bg-green-500" : entry.quality >= 5 ? "bg-yellow-500" : "bg-red-500"
                        }`}
                      >
                        {entry.quality}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contributing Factors Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-brand-primary">Contributing Factors Analysis</CardTitle>
              <CardDescription>Based on your sleep reports and patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contributingFactors.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-brand-primary">{item.factor}</h4>
                        <Badge variant={item.impact === "High" ? "destructive" : "secondary"}>
                          {item.impact} Impact
                        </Badge>
                      </div>
                      <div className="text-sm text-brand-gray">{item.frequency}</div>
                    </div>
                    <p className="text-sm text-brand-gray mb-3">{item.description}</p>
                    <div className="text-sm">
                      <span className="text-brand-gray">Recommended interventions: </span>
                      <span className="font-medium text-brand-primary">{item.interventions.join(", ")}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Personalized Interventions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-brand-primary">
                <Heart className="h-5 w-5" />
                Recommended Interventions
              </CardTitle>
              <CardDescription>Personalized based on your sleep patterns and contributing factors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {interventions.map((intervention, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-brand-primary">{intervention.title}</h4>
                          <Badge className="bg-green-100 text-green-800">{intervention.match} match</Badge>
                        </div>
                        <Badge variant="outline" className="mb-2">
                          {intervention.type}
                        </Badge>
                      </div>
                      <div className="text-right text-sm text-brand-gray">{intervention.timeCommitment}</div>
                    </div>
                    <p className="text-sm text-brand-gray mb-3">{intervention.description}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-brand-secondary hover:bg-brand-secondary/90">
                        Get Started
                      </Button>
                      <AskMindyLink
                        message={`Tell me more about ${intervention.title} and how it can help with my sleep as a caregiver. My main issues are ${selectedFactors.join(", ")}.`}
                        text="Ask Mindy"
                        mode="button"
                        buttonVariant="outline"
                        buttonSize="sm"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-brand-primary mb-2">Need More Personalized Help?</h4>
                <p className="text-sm text-brand-gray mb-3">
                  Get specific advice based on your unique caregiving situation and sleep challenges.
                </p>
                <AskMindyLink
                  message={`I just reported my sleep quality as ${selectedQuality}/5 for ${reportingPeriod}. My main contributing factors are: ${selectedFactors.join(", ")}. Can you help me create a personalized sleep improvement plan?`}
                  text="Get Personalized Sleep Plan"
                  mode="button"
                  buttonVariant="outline"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
