import { EmptyState } from "@/components/empty-state"
import {
  AlertTriangle,
  CalendarCheck,
  History,
  ClipboardList,
  Calendar,
  FileText,
  Activity,
  Heart,
  Brain,
  MessageCircle,
  Upload,
  HelpCircle,
  Plus,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function TodaysTasksEmptyState() {
  return (
    <EmptyState
      icon={AlertTriangle}
      title="No urgent tasks today"
      description="Great news! There are no urgent care tasks that require your immediate attention today. Check back later or view the care plan for upcoming items."
    />
  )
}

export function UpcomingEventsEmptyState() {
  return (
    <EmptyState
      icon={CalendarCheck}
      title="No upcoming appointments"
      description="There are no scheduled appointments or events in the near future. You can schedule new appointments or check with your care team for upcoming needs."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Calendar className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      }
    />
  )
}

export function PastEventsEmptyState() {
  return (
    <EmptyState
      icon={History}
      title="No completed events yet"
      description="Once you complete appointments, assessments, or care tasks, they will appear here for easy reference and review."
    />
  )
}

export function CarePlanEmptyState() {
  return (
    <EmptyState
      icon={ClipboardList}
      title="Care plan is being prepared"
      description="Your personalized care plan is being developed by your care team. It will include assessments, medications, and care goals tailored to your needs."
    />
  )
}

export function AppointmentsEmptyState() {
  return (
    <EmptyState
      icon={Calendar}
      title="No appointments scheduled"
      description="You don't have any appointments scheduled yet. Contact your care team to schedule your first appointment or assessment."
    />
  )
}

export function HealthRecordsEmptyState() {
  return (
    <EmptyState
      icon={FileText}
      title="No health records available"
      description="Medical records, test results, and health documents will appear here once uploaded or synced."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Upload className="mr-2 h-4 w-4" />
          Upload Records
        </Button>
      }
    />
  )
}

export function MessagesEmptyState() {
  return (
    <EmptyState
      icon={MessageCircle}
      title="No messages yet"
      description="Start a conversation with your care team or view message history here."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Start New Message
        </Button>
      }
    />
  )
}

export function HealthAssessmentsEmptyState() {
  return (
    <EmptyState
      icon={Activity}
      title="No assessments completed"
      description="Complete your first health assessment to track your progress and help your care team provide personalized recommendations."
    />
  )
}

export function PersonalHealthEmptyState() {
  return (
    <EmptyState
      icon={Heart}
      title="Start your health journey"
      description="Begin tracking your personal health metrics, complete assessments, and set wellness goals to get personalized insights."
    />
  )
}

export function CognitiveAssessmentEmptyState() {
  return (
    <EmptyState
      icon={Brain}
      title="No cognitive assessments yet"
      description="Take your first cognitive assessment to establish a baseline and track your cognitive health over time."
    />
  )
}

export function AskQuestionsEmptyState() {
  return (
    <EmptyState
      icon={HelpCircle}
      title="No questions asked yet"
      description="Ask your care team questions about treatment, medications, or any concerns you have."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <MessageCircle className="mr-2 h-4 w-4" />
          Ask a Question
        </Button>
      }
    />
  )
}

export function BrainTrainingEmptyState() {
  return (
    <EmptyState
      icon={Brain}
      title="Start your brain training journey"
      description="Begin with personalized cognitive exercises designed to strengthen memory, attention, and problem-solving skills."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Brain className="mr-2 h-4 w-4" />
          Start First Exercise
        </Button>
      }
    />
  )
}

export function SleepQualityEmptyState() {
  return (
    <EmptyState
      icon={Heart}
      title="Track your sleep patterns"
      description="Start monitoring your sleep quality to understand how rest affects your cognitive health and daily energy."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Log Sleep Data
        </Button>
      }
    />
  )
}

export function StressManagementEmptyState() {
  return (
    <EmptyState
      icon={Heart}
      title="Begin stress management"
      description="Learn techniques and track your stress levels to improve your overall well-being and caregiving capacity."
      action={
        <Button className="bg-green-600 hover:bg-green-700 text-white">
          <Activity className="mr-2 h-4 w-4" />
          Start Assessment
        </Button>
      }
    />
  )
}

export function FunctionalAssessmentEmptyState() {
  return (
    <EmptyState
      icon={Activity}
      title="Complete functional assessment"
      description="Evaluate daily living activities and functional abilities to create a comprehensive care plan."
      action={
        <Button className="bg-green-600 hover:bg-green-700 text-white">
          <ClipboardList className="mr-2 h-4 w-4" />
          Begin Assessment
        </Button>
      }
    />
  )
}

export function AdvancedDirectiveEmptyState() {
  return (
    <EmptyState
      icon={FileText}
      title="Create advanced directive"
      description="Document your healthcare preferences and wishes to ensure your care aligns with your values."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <FileText className="mr-2 h-4 w-4" />
          Start Planning
        </Button>
      }
    />
  )
}

export function CareJourneyEmptyState() {
  return (
    <EmptyState
      icon={Calendar}
      title="Your care journey is beginning"
      description="As you complete appointments and assessments, your personalized care timeline will appear here."
    />
  )
}

export function TrainingSessionsEmptyState() {
  return (
    <EmptyState
      icon={Brain}
      title="No training sessions yet"
      description="Complete your first cognitive exercise to start tracking your progress and building your training history."
      action={
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
          <Play className="mr-2 h-4 w-4" />
          Start Training
        </Button>
      }
    />
  )
}
