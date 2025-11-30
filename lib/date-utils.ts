/**
 * Formats a date string or Date object into a human-friendly relative format
 * Focused on helping members understand how soon their appointment is:
 * - Less than 7 days: "In X days" or "Today"/"Tomorrow"
 * - 1-4 weeks: "In X weeks"
 * - More than 4 weeks: returns null (use shouldShowRelativeDate to check)
 */
export function getRelativeDate(dateInput: string | Date): string | null {
  let targetDate: Date

  if (dateInput instanceof Date) {
    targetDate = new Date(dateInput)
  } else {
    // Parse the date - handle formats like "Aug 20, 2025" or "Due: Aug 15, 2025"
    const cleanDateStr = dateInput.replace(/^Due:\s*/i, "").trim()
    targetDate = new Date(cleanDateStr)
  }

  const today = new Date()

  // Reset time to midnight for accurate day comparison
  today.setHours(0, 0, 0, 0)
  targetDate.setHours(0, 0, 0, 0)

  const diffTime = targetDate.getTime() - today.getTime()
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

  // Past dates
  if (diffDays < 0) {
    const absDays = Math.abs(diffDays)
    if (absDays === 1) return "Yesterday"
    if (absDays < 7) return `${absDays} days ago`
    if (absDays < 14) return "Last week"
    if (absDays <= 28) return `${Math.floor(absDays / 7)} weeks ago`
    // More than 4 weeks ago - don't show relative
    return null
  }

  // Today and tomorrow
  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Tomorrow"

  // Less than a week - show days
  if (diffDays < 7) {
    return `In ${diffDays} days`
  }

  // 1-4 weeks - show weeks
  if (diffDays <= 28) {
    const weeks = Math.round(diffDays / 7)
    return `In ${weeks} week${weeks > 1 ? "s" : ""}`
  }

  // More than 4 weeks - don't show relative date
  return null
}

/**
 * Helper to check if we should show the relative date element
 * Returns false if more than 4 weeks away (or in the past beyond 4 weeks)
 */
export function shouldShowRelativeDate(dateInput: string | Date): boolean {
  return getRelativeDate(dateInput) !== null
}

/**
 * Returns appropriate styling classes based on how soon/urgent the date is
 */
export function getDateUrgencyStyle(dateInput: string | Date): string {
  let targetDate: Date

  if (dateInput instanceof Date) {
    targetDate = new Date(dateInput)
  } else {
    const cleanDateStr = dateInput.replace(/^Due:\s*/i, "").trim()
    targetDate = new Date(cleanDateStr)
  }

  const today = new Date()

  today.setHours(0, 0, 0, 0)
  targetDate.setHours(0, 0, 0, 0)

  const diffTime = targetDate.getTime() - today.getTime()
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return "text-slate-400" // Past
  if (diffDays === 0) return "text-amber-600 font-medium" // Today
  if (diffDays === 1) return "text-amber-500" // Tomorrow
  if (diffDays <= 7) return "text-blue-600" // This week
  return "text-slate-500" // Further out
}
