"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Target, Clock, TrendingUp, Play, CheckCircle2, Sparkles, Zap, Puzzle, Eye, Timer } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { useEmptyStates } from "@/components/developer-toggle"
import { BrainTrainingEmptyState, TrainingSessionsEmptyState } from "@/components/empty-states"

const weeklyProgress = {
  currentWeek: 3,
  totalWeeks: 4,
  sessionsCompleted: 5,
  totalSessions: 7,
  averageScore: 87,
  improvementTrend: "+12%",
}

const cognitiveExercises = [
  {
    id: "working-memory",
    title: "Working Memory Challenge",
    description: "Remember and manipulate sequences of numbers and letters",
    difficulty: "Medium",
    duration: "8 min",
    lastScore: 85,
    bestScore: 92,
    icon: Brain,
    status: "available",
  },
  {
    id: "attention-focus",
    title: "Attention & Focus Training",
    description: "Selective attention and sustained concentration exercises",
    difficulty: "Easy",
    duration: "6 min",
    lastScore: 91,
    bestScore: 94,
    icon: Eye,
    status: "completed_today",
  },
  {
    id: "processing-speed",
    title: "Processing Speed Boost",
    description: "Quick decision-making and reaction time challenges",
    difficulty: "Hard",
    duration: "10 min",
    lastScore: 78,
    bestScore: 83,
    icon: Zap,
    status: "available",
  },
  {
    id: "problem-solving",
    title: "Problem Solving Puzzles",
    description: "Logic puzzles and pattern recognition tasks",
    difficulty: "Medium",
    duration: "12 min",
    lastScore: 89,
    bestScore: 95,
    icon: Puzzle,
    status: "recommended",
  },
]

const recentSessions = [
  {
    date: "Today",
    exercise: "Attention & Focus Training",
    score: 91,
    duration: "6 min",
    improvement: "+3",
  },
  {
    date: "Yesterday",
    exercise: "Working Memory Challenge",
    score: 85,
    duration: "8 min",
    improvement: "+7",
  },
  {
    date: "Aug 15",
    exercise: "Problem Solving Puzzles",
    score: 89,
    duration: "12 min",
    improvement: "+2",
  },
]

const difficultyColors = {
  Easy: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Hard: "bg-red-100 text-red-800",
}

const statusConfig = {
  available: { color: "bg-blue-500", text: "Start" },
  completed_today: { color: "bg-green-500", text: "Completed" },
  recommended: { color: "bg-purple-500", text: "Recommended" },
}

export default function BrainTrainingPage() {
  const showEmptyStates = useEmptyStates()

  return (
    <>
      <PageHeader
        title="Brain Training"
        description="Strengthen your cognitive abilities with personalized exercises designed for caregivers."
      />

      <div className="grid gap-6">
        {/* Progress Overview */}
        {showEmptyStates || cognitiveExercises.length === 0 ? (
          <BrainTrainingEmptyState />
        ) : (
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
                      <Badge className="bg-brand-neutral-light text-brand-primary border-brand-neutral-light">
                        Brain training
                      </Badge>
                      <Sparkles className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-2xl">Monthly Progress</CardTitle>
                    <CardDescription className="text-white/85">
                      {weeklyProgress.sessionsCompleted}/{weeklyProgress.totalSessions} sessions completed
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 mt-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-white">{weeklyProgress.averageScore}%</div>
                      <div className="text-right">
                        <div className="text-sm text-green-300 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {weeklyProgress.improvementTrend} this month
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">Monthly Goal Progress</span>
                        <span className="text-white">
                          {weeklyProgress.sessionsCompleted}/{weeklyProgress.totalSessions} sessions
                        </span>
                      </div>
                      <Progress
                        value={(weeklyProgress.sessionsCompleted / weeklyProgress.totalSessions) * 100}
                        className="h-2"
                      />
                    </div>
                  </CardContent>
                </div>
              </div>

              {/* Right: imagery */}
              <div className="relative h-56 md:h-full">
                <img
                  src="/images/design-mode/mvh_A_professionally_illustrated_middle_aged_woman_using_a_lapt_929a6b36-b49b-4e87-a9b0-0c169663eb3c.png.jpeg"
                  alt="Brain training progress"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Inner callout with Mindy's insight */}
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/90 backdrop-blur rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-brand-primary">Mindy's Insight</span>
                  </div>
                  <p className="text-sm text-brand-gray mb-2">
                    Your attention scores are improving consistently! Consider increasing the difficulty on your next
                    working memory session to maintain the challenge.
                  </p>
                  <AskMindyLink
                    message="How can I optimize my brain training routine while managing my caregiving responsibilities? What's the best time of day for cognitive exercises?"
                    label="Ask for personalized tips"
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        <Tabs defaultValue="exercises" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="exercises">Monthly Exercises</TabsTrigger>
            <TabsTrigger value="history">Recent Sessions</TabsTrigger>
          </TabsList>

          <TabsContent value="exercises" className="space-y-4">
            <div className="grid gap-4">
              {cognitiveExercises.map((exercise) => (
                <Card key={exercise.id} className="bg-white hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <exercise.icon className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-brand-primary">{exercise.title}</CardTitle>
                          <CardDescription className="mt-1">{exercise.description}</CardDescription>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={difficultyColors[exercise.difficulty]}>{exercise.difficulty}</Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {exercise.duration}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button
                        className={`${statusConfig[exercise.status].color} text-white hover:opacity-90`}
                        disabled={exercise.status === "completed_today"}
                      >
                        {exercise.status === "completed_today" ? (
                          <>
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            {statusConfig[exercise.status].text}
                          </>
                        ) : (
                          <>
                            <Play className="mr-2 h-4 w-4" />
                            {statusConfig[exercise.status].text}
                          </>
                        )}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div>
                          <span className="text-brand-gray">Last Score:</span>
                          <span className="ml-1 font-semibold text-brand-primary">{exercise.lastScore}%</span>
                        </div>
                        <div>
                          <span className="text-brand-gray">Best Score:</span>
                          <span className="ml-1 font-semibold text-green-600">{exercise.bestScore}%</span>
                        </div>
                      </div>
                      {exercise.status === "recommended" && (
                        <Badge className="bg-purple-100 text-purple-800">
                          <Target className="mr-1 h-3 w-3" />
                          Recommended for you
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            {/* Recent Training Sessions */}
            {showEmptyStates || recentSessions.length === 0 ? (
              <TrainingSessionsEmptyState />
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="text-brand-primary">Recent Training Sessions</CardTitle>
                  <CardDescription>Your cognitive training history and progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSessions.map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-brand-primary">{session.exercise}</div>
                          <div className="text-sm text-brand-gray flex items-center gap-2">
                            <span>{session.date}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Timer className="h-3 w-3" />
                              {session.duration}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-brand-primary">{session.score}%</div>
                          <div className="text-sm text-green-600">+{session.improvement} points</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
