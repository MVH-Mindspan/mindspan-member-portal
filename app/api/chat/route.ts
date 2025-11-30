import { NextRequest } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

// Note: No `runtime = 'edge'` per guidelines.

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json() as { prompt?: string }

    if (!prompt || prompt.trim().length === 0) {
      return Response.json({ text: "Please enter a question about appointments, assessments, lab results, or your care plan." }, { status: 400 })
    }

    // Safe fallback when no key is configured in the environment
    if (!process.env.OPENAI_API_KEY) {
      const mock =
        "I’m Mindy. To enable real answers, add your OPENAI_API_KEY in your project settings. For now, here’s a tip: You can view Michael’s upcoming Neurology Follow‑up on Aug 20, 2025 in Appointments. You can also review the Functional Assessment due Oct 10, 2025 in Health Assessments. Would you like me to set reminders for both?"
      return Response.json({ text: mock })
    }

    const system =
      "You are Mindy, an empathetic, evidence-driven assistant for caregivers and patients using the Mindspan portal. " +
      "Be concise, reassuring, and actionable. Emphasize early intervention and evidence-based guidance. " +
      "If actions are requested, suggest next steps inside the portal (Appointments, Health Assessments, Care Plan). " +
      "Avoid exposing PHI or internal IDs. Acknowledge privacy & HIPAA-conscious handling."

    const { text } = await generateText({
      model: openai("gpt-5"),
      system,
      prompt,
    })

    return Response.json({ text })
  } catch (err) {
    console.error(err)
    return Response.json({ text: "Sorry, I ran into an issue answering that. Please try again." }, { status: 500 })
  }
}
