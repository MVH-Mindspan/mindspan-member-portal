"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Clock, AlertTriangle, CheckCircle2, Sparkles, Play, Phone } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useEmptyStates } from "@/components/developer-toggle"
import { StressManagementEmptyState } from "@/components/empty-states"

const stressAssessment = {
  lastScore: 18,
  maxScore: 40,
  level: "Moderate",
  trend: "stable",
  lastAssessment: "Aug 10, 2025",
  nextDue: "Sep 10, 2025",
}

const stressFactors = [
  {
    factor: "Caregiving Responsibilities",
    level: "High",
    impact: 8,
    description: "Managing Michael's daily care and medical appointments",
    color: "text-red-600",
  },
  {
    factor: "Sleep Disruption",
    level: "Medium",
    impact: 6,
    description: "Interrupted sleep due to worry and night-time care needs",
    color: "text-yellow-600",
  },
  {
    factor: "Social Isolation",
    level: "Medium",
    impact: 5,
    description: "Less time for social activities and friendships",
    color: "text-yellow-600",
  },
  {
    factor: "Financial Concerns",
    level: "Low",
    impact: 3,
    description: "Healthcare costs and potential care facility expenses",
    color: "text-blue-600",
  },
]

const copingStrategies = [
  {
    category: "Daily Practices",
    strategies: [
      {
        name: "Morning Meditation",
        duration: "10 minutes",
        frequency: "Daily",
        effectiveness: 85,
        status: "active",
      },
      {
        name: "Deep Breathing Exercises",
        duration: "5 minutes",
        frequency: "As needed",
        effectiveness: 78,
        status: "active",
      },
      {
        name: "Gratitude Journaling",
        duration: "5 minutes",
        frequency: "Evening",
        effectiveness: 72,
        status: "needs_attention",
      },
    ],
  },
  {
    category: "Weekly Activities",
    strategies: [
      {
        name: "Support Group Meeting",
        duration: "90 minutes",
        frequency: "Weekly",
        effectiveness: 92,
        status: "active",
      },
      {
        name: "Nature Walks",
        duration: "30 minutes",
        frequency: "3x per week",
        effectiveness: 88,
        status: "active",
      },
      {
        name: "Video Call with Friends",
        duration: "45 minutes",
        frequency: "Weekly",
        effectiveness: 75,
        status: "needs_attention",
      },
    ],
  },
]

const warningSignsChecklist = [
  {
    sign: "Feeling overwhelmed most days",
    present: false,
    severity: "high",
  },
  {
    sign: "Difficulty sleeping or staying asleep",
    present: true,
    severity: "medium",
  },
  {
    sign: "Loss of interest in activities you used to enjoy",
    present: false,
    severity: "high",
  },
  {
    sign: "Frequent headaches or muscle tension",
    present: true,
    severity: "medium",
  },
  {
    sign: "Increased irritability or mood swings",
    present: false,
    severity: "medium",
  },
  {
    sign: "Difficulty concentrating or making decisions",
    present: false,
    severity: "high",
  },
]

const resources = [
  {
    type: "Crisis Support",
    name: "National Suicide Prevention Lifeline",
    contact: "988",
    description: "24/7 crisis support and suicide prevention",
  },
  {
    type: "Caregiver Support",
    name: "Alzheimer's Association Helpline",
    contact: "1-800-272-3900",
    description: "24/7 support for caregivers and families",
  },
  {
    type: "Mental Health",
    name: "SAMHSA National Helpline",
    contact: "1-800-662-4357",
    description: "Treatment referral and information service",
  },
]

const levelColors = {
  Low: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-red-100 text-red-800",
  Moderate: "bg-yellow-100 text-yellow-800",
}

const statusColors = {
  active: "bg-green-100 text-green-800",
  needs_attention: "bg-yellow-100 text-yellow-800",
}

export default function StressManagementPage() {
  const showEmptyStates = useEmptyStates()
  const presentWarnings = warningSignsChecklist.filter((sign) => sign.present)
  const highSeverityWarnings = presentWarnings.filter((sign) => sign.severity === "high")

  if (showEmptyStates || stressFactors.length === 0) {
    return (
      <>
        <PageHeader
          title="Caregiver Stress Management"
          description="Monitor and manage your stress levels while providing care for Michael."
        />
        <StressManagementEmptyState />
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Caregiver Stress Management"
        description="Monitor and manage your stress levels while providing care for Michael."
      />

      <div className="grid gap-6">
        {/* Simple Header with Metrics */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Heart className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-brand-primary">Stress Management</CardTitle>
                <CardDescription>Supporting your wellbeing while caring for Michael</CardDescription>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="text-2xl font-bold text-brand-primary mb-1">
                  {stressAssessment.lastScore}/{stressAssessment.maxScore}
                </div>
                <div className="text-sm text-brand-gray">Current Stress Level</div>
                <Badge className="mt-2 bg-blue-100 text-blue-800">{stressAssessment.level}</Badge>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <div className="text-2xl font-bold text-brand-primary mb-1">
                  {copingStrategies.reduce(
                    (acc, cat) => acc + cat.strategies.filter((s) => s.status === "active").length,
                    0,
                  )}
                </div>
                <div className="text-sm text-brand-gray">Active Strategies</div>
                <div className="text-xs text-green-600 mt-1">Working well</div>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <div className="text-2xl font-bold text-brand-primary mb-1">{stressAssessment.nextDue}</div>
                <div className="text-sm text-brand-gray">Next Check-in</div>
                <div className="text-xs text-purple-600 mt-1">Stay on track</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="bg-brand-secondary hover:bg-brand-secondary/90 text-white">
                <Play className="mr-2 h-4 w-4" />
                Take Stress Assessment
              </Button>
              <AskMindyLink
                message="I'm feeling overwhelmed with my caregiving responsibilities. Can you help me identify specific strategies to manage my stress while still providing good care for Michael?"
                text="Get personalized stress help"
                mode="button"
                buttonVariant="outline"
              />
            </div>
          </CardContent>
        </Card>

        {/* Gentle Check-in Alert */}
        {presentWarnings.length > 0 && (
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Heart className="h-5 w-5" />
                Wellness Check-in
              </CardTitle>
              <CardDescription className="text-blue-700">
                We've noticed {presentWarnings.length} areas that might benefit from some extra attention
                {highSeverityWarnings.length > 0 && ` (${highSeverityWarnings.length} priority areas)`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                {presentWarnings.map((warning, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-white rounded border border-blue-100">
                    <div
                      className={`w-2 h-2 rounded-full ${warning.severity === "high" ? "bg-orange-400" : "bg-blue-400"}`}
                    />
                    <span className="text-sm text-brand-primary">{warning.sign}</span>
                  </div>
                ))}
              </div>
              {highSeverityWarnings.length > 0 && (
                <div className="p-4 bg-white border border-orange-200 rounded-lg">
                  <p className="text-sm text-brand-primary mb-3">
                    <strong>Gentle reminder:</strong> Some of these signs suggest you might benefit from additional
                    support. You're doing an amazing job caring for Michael, and it's important to care for yourself
                    too.
                  </p>
                  <Button className="bg-brand-secondary hover:bg-brand-secondary/90 text-white">
                    <Phone className="mr-2 h-4 w-4" />
                    Explore Support Options
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="factors" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="factors">Stress Factors</TabsTrigger>
            <TabsTrigger value="strategies">Coping Strategies</TabsTrigger>
            <TabsTrigger value="warning-signs">Warning Signs</TabsTrigger>
            <TabsTrigger value="resources">Support Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="factors" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-brand-primary">Your Stress Factors</CardTitle>
                <CardDescription>Understanding what contributes to your caregiver stress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stressFactors.map((factor, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-brand-primary">{factor.factor}</h4>
                          <Badge className={levelColors[factor.level]}>{factor.level} Impact</Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-brand-primary">{factor.impact}/10</div>
                          <div className="text-xs text-brand-gray">Impact Level</div>
                        </div>
                      </div>
                      <p className="text-sm text-brand-gray">{factor.description}</p>
                      <div className="mt-2">
                        <Progress value={factor.impact * 10} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="strategies" className="space-y-4">
            {copingStrategies.map((category, categoryIndex) => (
              <Card key={categoryIndex}>
                <CardHeader>
                  <CardTitle className="text-brand-primary">{category.category}</CardTitle>
                  <CardDescription>Your current stress management practices</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.strategies.map((strategy, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-brand-primary">{strategy.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-brand-gray">
                              <Clock className="h-3 w-3" />
                              <span>{strategy.duration}</span>
                              <span>•</span>
                              <span>{strategy.frequency}</span>
                            </div>
                          </div>
                          <Badge className={statusColors[strategy.status]}>
                            {strategy.status === "active" ? "Active" : "Needs Attention"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-brand-gray">Effectiveness:</span>
                          <Progress value={strategy.effectiveness} className="flex-1 h-2" />
                          <span className="text-sm font-medium text-brand-primary">{strategy.effectiveness}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="warning-signs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-brand-primary">Caregiver Stress Warning Signs</CardTitle>
                <CardDescription>Monitor these signs to catch stress early</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {warningSignsChecklist.map((sign, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {sign.present ? (
                          <AlertTriangle
                            className={`h-4 w-4 ${sign.severity === "high" ? "text-red-600" : "text-yellow-600"}`}
                          />
                        ) : (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        )}
                        <span className="text-sm text-brand-primary">{sign.sign}</span>
                      </div>
                      <Badge
                        className={
                          sign.present
                            ? sign.severity === "high"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }
                      >
                        {sign.present ? "Present" : "Not Present"}
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-brand-primary">Mindy's Guidance</span>
                  </div>
                  <p className="text-sm text-brand-gray mb-3">
                    It's important to regularly check in with yourself. Caregiver stress is common and treatable.
                  </p>
                  <AskMindyLink
                    message="I'm experiencing some warning signs of caregiver stress. Can you help me understand what steps I should take and when I might need professional help?"
                    text="Get guidance on warning signs"
                    mode="button"
                    buttonVariant="outline"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-brand-primary">
                  <Phone className="h-5 w-5" />
                  Support Resources
                </CardTitle>
                <CardDescription>Professional help and support services available to you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.map((resource, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Badge className="mb-2">{resource.type}</Badge>
                          <h4 className="font-medium text-brand-primary">{resource.name}</h4>
                          <p className="text-sm text-brand-gray">{resource.description}</p>
                        </div>
                        <Button className="bg-brand-secondary hover:bg-brand-secondary/90 text-white">
                          <Phone className="mr-2 h-4 w-4" />
                          {resource.contact}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium text-brand-primary mb-2">When to Seek Professional Help</h4>
                  <ul className="text-sm text-brand-gray space-y-1">
                    <li>• You're experiencing thoughts of self-harm</li>
                    <li>• You feel unable to care for yourself or Michael</li>
                    <li>• You're using alcohol or substances to cope</li>
                    <li>• You feel hopeless or extremely overwhelmed most days</li>
                    <li>• Your physical health is declining due to stress</li>
                  </ul>
                  <div className="mt-3 flex gap-2">
                    <AskMindyLink
                      message="How do I know when my caregiver stress has reached a level where I need professional help? What are the signs I should watch for?"
                      text="When to seek help"
                      mode="button"
                      buttonVariant="outline"
                    />
                    <AskMindyLink
                      message="What types of professional support are available for caregivers, and how do I find the right help for my situation?"
                      text="Types of professional help"
                      mode="button"
                      buttonVariant="outline"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
