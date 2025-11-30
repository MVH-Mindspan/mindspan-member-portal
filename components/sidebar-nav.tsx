"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  BrainCircuit,
  Home,
  ClipboardList,
  Calendar,
  FileText,
  Activity,
  MessageSquare,
  BookOpen,
  Brain,
  Heart,
  Moon,
  Target,
  Palette,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

// Grouped navigation, preserving existing link styles and behavior.
// Home stands alone. Then grouped headings: Plan, Visits, Track, Records & Support.
const caregiverGroups = [
  {
    heading: null as string | null,
    items: [{ href: "/caregiver", icon: Home, label: "Home", isComingSoon: false }],
  },
  {
    heading: "Track",
    items: [
      { href: "/health-assessments", icon: FileText, label: "Assessments", isComingSoon: false, badge: 2 },
      { href: "/health-profile", icon: Activity, label: "Profile & Trends", isComingSoon: true },
    ],
  },
  {
    heading: "Plan",
    items: [{ href: "/care-plan", icon: ClipboardList, label: "Plan", isComingSoon: true }],
  },
  {
    heading: "Visits",
    items: [{ href: "/appointments", icon: Calendar, label: "Appointments", isComingSoon: true }],
  },
  {
    heading: "Records & Support",
    items: [
      { href: "/health-records", icon: BookOpen, label: "Documents", isComingSoon: true },
      { href: "/ask-questions", icon: MessageSquare, label: "Messages", isComingSoon: true },
    ],
  },
] as const

// Sarah's personal health journey navigation
const personalGroups = [
  {
    heading: null as string | null,
    items: [{ href: "/personal", icon: Home, label: "Home", isComingSoon: false }],
  },
  {
    heading: "Your Health",
    items: [
      { href: "/personal/cognitive-assessment", icon: Brain, label: "Cognitive Assessment", isComingSoon: false },
      { href: "/personal/brain-training", icon: Target, label: "Brain Training", isComingSoon: true },
    ],
  },
  {
    heading: "Wellness",
    items: [
      { href: "/personal/sleep-quality", icon: Moon, label: "Sleep Quality", isComingSoon: true },
      { href: "/personal/stress-management", icon: Heart, label: "Stress Management", isComingSoon: true },
    ],
  },
  {
    heading: "Support",
    items: [{ href: "/ask-questions", icon: MessageSquare, label: "Messages", isComingSoon: true }],
  },
] as const

// Dev-only navigation group
const devGroups = [
  {
    heading: "Developer",
    items: [{ href: "/dev/design-system", icon: Palette, label: "Design System", isComingSoon: false }],
  },
] as const

const SHOW_DEV_NAV = true

export function SidebarNav() {
  const pathname = usePathname()

  // Determine which navigation to show based on current path
  const isPersonalExperience = pathname.startsWith("/personal")
  const groups = isPersonalExperience ? personalGroups : caregiverGroups

  return (
    <div className="flex-1">
      <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
        {groups.map((group, gi) => (
          <div key={gi} className={cn(gi === 0 ? "" : "mt-4")}>
            {group.heading ? (
              <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                {group.heading}
              </div>
            ) : null}

            {group.items.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              const badgeCount = item.badge
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between rounded-lg px-3 py-2 text-brand-gray transition-all hover:text-brand-primary",
                    active && "bg-brand-primary text-white hover:text-white",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Icon className={cn("h-4 w-4 shrink-0", badgeCount && !active && "text-foreground")} />
                    <span
                      className={cn(
                        "truncate",
                        badgeCount && "font-semibold",
                        badgeCount && !active && "text-foreground",
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                  {badgeCount ? (
                    <Badge className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500 p-0 text-[10px] text-white hover:bg-red-600">
                      {badgeCount}
                    </Badge>
                  ) : null}
                  {item.isComingSoon && (
                    <Badge
                      variant="secondary"
                      className="ml-auto shrink-0 text-[10px] px-1.5 py-0 h-5 bg-gray-100 text-gray-500 hover:bg-gray-100 group-hover:text-brand-primary group-hover:bg-brand-primary/10"
                    >
                      Soon
                    </Badge>
                  )}
                </Link>
              )
            })}
          </div>
        ))}

        {SHOW_DEV_NAV &&
          devGroups.map((group, gi) => (
            <div key={`dev-${gi}`} className="mt-4">
              {group.heading ? (
                <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-orange-500">
                  {group.heading}
                </div>
              ) : null}

              {group.items.map((item) => {
                const active = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "group flex items-center justify-between rounded-lg px-3 py-2 text-brand-gray transition-all hover:text-brand-primary",
                      active && "bg-brand-primary text-white hover:text-white",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    <Badge
                      variant="outline"
                      className="ml-auto shrink-0 text-[10px] px-1.5 py-0 h-5 border-orange-300 text-orange-500"
                    >
                      Dev
                    </Badge>
                  </Link>
                )
              })}
            </div>
          ))}
      </nav>
    </div>
  )
}

export function MobileSidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  // Determine which navigation to show based on current path
  const isPersonalExperience = pathname.startsWith("/personal")
  const groups = isPersonalExperience ? personalGroups : caregiverGroups

  return (
    <nav className="grid gap-2 text-lg font-medium p-4">
      <Link
        href="/caregiver"
        className="flex items-center gap-2 text-lg font-semibold mb-4 border-b pb-4"
        onClick={() => onNavigate?.()}
      >
        <BrainCircuit className="h-6 w-6 text-brand-primary" />
        <span className="text-brand-primary">Mindspan</span>
      </Link>

      {groups.map((group, gi) => (
        <div key={gi} className={cn(gi === 0 ? "" : "mt-2")}>
          {group.heading ? (
            <div className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{group.heading}</div>
          ) : null}

          {group.items.map((item) => {
            const active = pathname === item.href
            const Icon = item.icon
            const badgeCount = item.badge
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "group flex items-center justify-between rounded-lg px-3 py-2 text-brand-gray transition-all hover:text-brand-primary",
                  active && "bg-brand-primary text-white hover:text-white",
                )}
                aria-current={active ? "page" : undefined}
                onClick={() => onNavigate?.()}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Icon className={cn("h-5 w-5 shrink-0", badgeCount && !active && "text-foreground")} />
                  <span
                    className={cn(
                      "truncate",
                      badgeCount && "font-semibold",
                      badgeCount && !active && "text-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                </div>
                {badgeCount ? (
                  <Badge className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500 p-0 text-[10px] text-white hover:bg-red-600">
                    {badgeCount}
                  </Badge>
                ) : null}
                {item.isComingSoon && (
                  <Badge
                    variant="secondary"
                    className="ml-auto shrink-0 text-[10px] px-1.5 py-0 h-5 bg-gray-100 text-gray-500 hover:bg-gray-100 group-hover:text-brand-primary group-hover:bg-brand-primary/10"
                  >
                    Soon
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>
      ))}

      {SHOW_DEV_NAV &&
        devGroups.map((group, gi) => (
          <div key={`dev-${gi}`} className="mt-2">
            {group.heading ? (
              <div className="px-1 text-xs font-semibold uppercase tracking-wide text-orange-500">{group.heading}</div>
            ) : null}

            {group.items.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between rounded-lg px-3 py-2 text-brand-gray transition-all hover:text-brand-primary",
                    active && "bg-brand-primary text-white hover:text-white",
                  )}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onNavigate?.()}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className="ml-auto shrink-0 text-[10px] px-1.5 py-0 h-5 border-orange-300 text-orange-500"
                  >
                    Dev
                  </Badge>
                </Link>
              )
            })}
          </div>
        ))}
    </nav>
  )
}
