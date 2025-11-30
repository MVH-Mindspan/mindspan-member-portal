"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

type Message = { id: string; role: "assistant" | "user"; content: string }

export default function ChatSidebar() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "m-0", role: "assistant", content: "Hello Sarah! I’m Mindy. How can I help with Michael’s care today?" },
  ])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, pending])

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || pending) return

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: trimmed }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setPending(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt([...messages, userMsg]) }),
      })
      const data = (await res.json()) as { text?: string }
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.text ?? "Sorry, I couldn’t process that. Please try again.",
      }
      setMessages((m) => [...m, assistantMsg])
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="hidden lg:flex sticky top-0 h-[100dvh] max-h-[100dvh] flex-col border-l bg-brand-light-gray/40 overscroll-contain">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <h3 className="font-semibold text-brand-primary">Chat with Mindy</h3>
      </div>

      {/* Only this scrolls within the fixed column */}
      <ScrollArea className="flex-1 min-h-0 p-4 bg-white">
        <div className="space-y-3 text-sm">
          {messages.map((m) => (
            <ChatBubble key={m.id} role={m.role} content={m.content} />
          ))}
          {pending && <ChatBubble role="assistant" content="Thinking…" muted />}
          <div ref={endRef} />
        </div>
      </ScrollArea>

      {/* Composer permanently fixed and visible */}
      <div className="sticky bottom-0 px-4 pt-2 border-t bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
        <p className="text-[11px] text-center text-brand-gray/80 mb-2 flex items-center justify-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5" /> Your conversations are private and HIPAA‑conscious.
        </p>
        <form onSubmit={handleSend} className="relative">
          <Input
            aria-label="Ask Mindy a question"
            placeholder="Type your question..."
            className="pr-12"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={pending}
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-1 -translate-y-1/2"
            aria-label="Send message"
            disabled={pending || input.trim().length === 0}
          >
            <Send className={cn("h-5 w-5", pending ? "text-brand-gray" : "text-brand-secondary")} />
          </Button>
        </form>
      </div>
    </div>
  )
}

function ChatBubble({ role, content, muted }: { role: "assistant" | "user"; content: string; muted?: boolean }) {
  const isAssistant = role === "assistant"
  return (
    <div className={cn("w-full flex", isAssistant ? "justify-start" : "justify-end")}>
      <Card
        className={cn(
          "max-w-[85%] px-3.5 py-2 text-sm shadow-sm",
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

function buildPrompt(history: Message[]) {
  const header =
    "You are Mindy, the Mindspan assistant. Keep answers concise, warm, and actionable. " +
    "Offer steps in the portal (Care Plan, Appointments, Health Assessments)."

  const recent = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "User" : "Mindy"}: ${m.content}`)
    .join("\n")

  return `${header}\n\nRecent messages:\n${recent}\n\nReply to the last user message as Mindy.`
}
