"use client"

import type React from "react"
import { Menu, ChevronDown, LogOut, HelpCircle, Send } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MobileSidebarNav, SidebarNav } from "@/components/sidebar-nav"
import ChatSidebar from "@/components/chat-sidebar"
import { PageTransition } from "@/components/page-transition"
import { MindyAssistant } from "@/components/mindy-assistant"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ScrollToTopOnLoad } from "@/components/scroll-reset"
import { DeveloperToggle } from "@/components/developer-toggle"
import { useState } from "react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const displayName = "Sarah C."
  const avatarUrl: string | undefined = undefined
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="relative grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr_320px] bg-muted">
      <ScrollToTopOnLoad />

      <div className="hidden border-r border-border/50 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2 bg-card/50 backdrop-blur-sm">
          <div className="flex h-14 items-center border-b border-border/50 px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <img
                src="/images/design-mode/Logo%20green%402x.png"
                alt="Mindspan logo"
                className="h-6 w-auto md:h-7"
                height={29}
                width={128}
              />
            </Link>
          </div>
          <SidebarNav />
        </div>
      </div>

      <div className="flex min-h-0 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-border/50 bg-card/80 backdrop-blur-md px-4 shadow-sm lg:h-[60px] lg:px-6">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                shape="pill"
                className="shrink-0 md:hidden bg-transparent"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <MobileSidebarNav onNavigate={() => setIsMobileMenuOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="w-full flex-1" />

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" shape="pill" className="rounded-full" aria-label="Help">
                  <HelpCircle className="h-5 w-5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Help</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  shape="pill"
                  className="relative rounded-full"
                  aria-label="Open messages"
                >
                  <Link href="/ask-questions">
                    <Send className="h-5 w-5 text-muted-foreground" />
                    <span
                      aria-hidden="true"
                      className="absolute -right-0.5 -top-0.5 inline-flex h-2.5 w-2.5 rounded-full bg-red-500"
                    />
                    <span className="sr-only">You have 1 unread message</span>
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Messages</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <DeveloperToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative flex items-center gap-2" aria-label="Account and settings">
                <Avatar className="h-8 w-8 bg-accent text-white ring-1 ring-border">
                  <AvatarImage src={avatarUrl ?? ""} alt={displayName} className="bg-accent" />
                  <AvatarFallback className="bg-accent text-white">{initials}</AvatarFallback>
                </Avatar>
                <span className="hidden lg:inline">{displayName}</span>
                <ChevronDown className="hidden h-4 w-4 lg:inline" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="text-sm">
                Signed in as
                <div className="truncate font-medium">{displayName}</div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">View profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/caregiver">Switch care recipient</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/care-plan">View Care Plan</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/appointments">Appointments</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="relative flex flex-1 min-h-0 flex-col overflow-y-auto gap-6 md:gap-8 p-4 md:p-8 bg-muted">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>

      <ChatSidebar />

      <MindyAssistant
        hideTrigger
        context="Mindspan dashboard context. Prioritize safety, adherence, and caregiver support for CDR 2."
      />
    </div>
  )
}
