"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, ShieldCheck, Loader2, Sparkles, MessageSquare } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Message = { id: string; role: "assistant" | "user"; content: string }

export function MindyAssistant({
  context,
  quickQuestions = [
    "What does CDR 2 mean for daily safety?",
    "How should I prepare for the neurology follow-up?",
    "Explain the functional assessment in simple terms.",
    "What are the most important actions to prioritize this week?",
  ],
  hideTrigger = false,
}: {
  context: string
  quickQuestions?: string[]
  hideTrigger?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi, I’m Mindy. I can answer questions about your care plan. You can ask about appointments, assessments, legal documents, or next steps.",
    },
  ])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null)

  function autoResize() {
    const el = textAreaRef.current
    if (!el) return
    el.style.height = "0px"
    const next = Math.min(el.scrollHeight, 320)
    el.style.height = `${next}px`
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, pending, open])

  // Open with seeded question
  useEffect(() => {
    function onAsk(e: Event) {
      const ce = e as CustomEvent<string>
      const seed = ce.detail
      if (typeof seed === "string" && seed.trim().length > 0) {
        setOpen(true)
        setInput(seed)
      }
    }
    window.addEventListener("mindy:ask", onAsk as EventListener)
    return () => window.removeEventListener("mindy:ask", onAsk as EventListener)
  }, [])

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => {
        textAreaRef.current?.focus()
        autoResize()
      }, 50)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    autoResize()
  }, [input])

  const systemHeader = useMemo(
    () =>
      [
        "You are Mindy, an empathetic assistant in the Mindspan portal.",
        "The patient has Clinical Dementia Rating (CDR) of 2 (moderate).",
        "Provide clear, actionable, evidence‑informed guidance.",
        "Focus on safety, medications, caregiver support, and planning.",
        "Keep answers concise with next steps in this portal.",
      ].join(" "),
    [],
  )

  async function send(inputOverride?: string) {
    const text = (inputOverride ?? input).trim()
    if (!text || pending) return

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setPending(true)

    try {
      const prompt =
        `${systemHeader}\n\nContext:\n${context}\n\nRecent messages:\n` +
        messages
          .slice(-6)
          .map((m) => `${m.role === "user" ? "User" : "Mindy"}: ${m.content}`)
          .join("\n") +
        `\n\nUser: ${text}\nMindy:`

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })
      const data = (await res.json()) as { text?: string }
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.text ?? "Sorry, I couldn’t process that right now. Please try again or refine your question.",
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "I ran into a problem sending your question. Please try again.",
        },
      ])
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={cn("fixed bottom-6 right-6 z-40", hideTrigger && "pointer-events-none")}>
      <Sheet open={open} onOpenChange={setOpen}>
        {!hideTrigger && (
          <SheetTrigger asChild>
            <Button className="rounded-pill shadow-lg bg-brand-primary-light hover:bg-brand-primary-light/90 text-white">
              <MessageSquare className="mr-2 h-4 w-4" />
              Ask Mindy
            </Button>
          </SheetTrigger>
        )}
        <SheetContent side="right" className="w-[90vw] sm:w-[480px] p-0 flex h-[100dvh] max-h-[100dvh] flex-col">
          <SheetHeader className="px-4 pt-4 pb-2 border-b bg-white">
            <SheetTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-brand-primary" />
              Ask Mindy about your care
            </SheetTitle>
            <p className="text-xs text-brand-gray px-1 pb-2 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Private and HIPAA‑conscious
            </p>
          </SheetHeader>

          <div className="flex-1 min-h-0">
            <ScrollArea className="h-full px-4 py-3">
              <div className="space-y-3">
                {messages.map((m) => (
                  <ChatBubble key={m.id} role={m.role} content={m.content} />
                ))}
                {pending && <ChatBubble role="assistant" content="Thinking…" muted />}
                <div ref={endRef} />
              </div>
            </ScrollArea>
          </div>

          <div className="px-4 pt-2 border-t bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 pb-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
            <div className="flex flex-wrap gap-2 mb-2">
              {quickQuestions.map((q) => (
                <Button
                  key={q}
                  variant="outline"
                  size="sm"
                  className="rounded-pill bg-transparent"
                  onClick={() => send(q)}
                  disabled={pending}
                >
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                  {q}
                </Button>
              ))}
            </div>
            {/* Active-state multi-line composer */}
            <div className="group relative rounded-xl border bg-white p-2 transition ring-0 focus-within:border-brand-secondary focus-within:ring-2 focus-within:ring-brand-secondary/60">
              <Textarea
                ref={textAreaRef}
                placeholder="Ask Mindy about appointments, assessments, documents, or next steps…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onInput={autoResize}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !pending && input.trim().length > 0) {
                    e.preventDefault()
                    void send()
                  }
                }}
                disabled={pending}
                rows={3}
                className="min-h-[3.5rem] max-h-40 resize-none sm:resize-y overflow-auto pr-12 pb-6 text-base leading-6"
                aria-label="Ask Mindy a question"
              />
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 bottom-2 h-10 w-10"
                onClick={() => send()}
                disabled={pending || input.trim().length === 0}
                aria-label="Send"
              >
                {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              </Button>
            </div>
            <p className="mt-1 text-[11px] text-brand-gray/80">
              Tip: Press Enter to send. Use Shift+Enter for a new line. The box glows when active.
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

function ChatBubble({ role, content, muted }: { role: "assistant" | "user"; content: string; muted?: boolean }) {
  const isAssistant = role === "assistant"
  return (
    <div className={cn("w-full flex", isAssistant ? "justify-start" : "justify-end")}>
      <Card
        className={cn(
          "max-w-[84%] px-3.5 py-2 text-sm shadow-sm",
          isAssistant
            ? "bg-brand-neutral-light text-brand-primary rounded-bl-none"
            : "bg-white text-brand-primary rounded-br-none",
          muted && "opacity-70",
        )}
      >
        {content}
      </Card>
    </div>
  )
}
