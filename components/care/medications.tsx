"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { AskMindyLink } from "@/components/ask-mindy-link"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Med = { name: string; schedule: string; instructions: string }

export function MedicationDetails({ meds }: { meds?: Med[] }) {
  const { toast } = useToast()

  const medications: Med[] = meds ?? [
    {
      name: "Donepezil 10 mg",
      schedule: "Nightly",
      instructions: "Take with food, preferably at the same time each evening.",
    },
    {
      name: "Memantine 5 mg",
      schedule: "Morning",
      instructions: "Take with water. Do not crush or chew. Review dosing after 2 weeks.",
    },
    {
      name: "Sertraline 50 mg",
      schedule: "Morning",
      instructions: "Take with or without food. Monitor sleep and mood changes.",
    },
  ]

  return (
    <div className="space-y-3 rounded-xl border border-brand-neutral-light bg-white p-3">
      <p className="text-sm text-brand-gray">Medications on file and quick actions.</p>
      <div className="space-y-3">
        {medications.map((med) => (
          <MedicationRow
            key={med.name}
            med={med}
            onNoteSaved={() =>
              toast({
                title: "Note saved",
                description: `Saved a note for ${med.name}.`,
              })
            }
            onStopped={() =>
              toast({
                title: "Care team notified",
                description: `${med.name} marked as no longer taken.`,
              })
            }
            onMissedToday={() =>
              toast({
                title: "Marked as missed today",
                description: `${med.name} has been marked as not taken today.`,
              })
            }
          />
        ))}
      </div>
    </div>
  )
}

export function MedicationRow({
  med,
  onNoteSaved,
  onStopped,
  onMissedToday,
}: {
  med: Med
  onNoteSaved: () => void
  onStopped: () => void
  onMissedToday: () => void
}) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState("")

  return (
    <div className="rounded-lg border bg-white p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-brand-primary">{med.name}</p>
            <Badge className="bg-brand-neutral-light text-brand-primary border-brand-neutral-light">
              {med.schedule}
            </Badge>
          </div>
          <p className="text-sm text-brand-gray">{med.instructions}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Add note */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-pill bg-transparent">
                Add note
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add a note about {med.name}</DialogTitle>
              </DialogHeader>
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Noticed mild nausea in the morning. Will monitor this week."
                rows={5}
              />
              <DialogFooter>
                <Button
                  onClick={() => {
                    onNoteSaved()
                    setNote("")
                    setOpen(false)
                  }}
                  className="rounded-pill"
                >
                  Save note
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Not taking / Missed paths */}
          <NotTakingPaths
            medName={med.name}
            note={note}
            onNoteChange={setNote}
            onMissedToday={() => {
              onMissedToday()
              if (note.trim().length > 0) {
                onNoteSaved()
              }
              setNote("")
            }}
            onStopped={() => {
              onStopped()
              setNote("")
            }}
          />

          {/* Ask Mindy */}
          <AskMindyLink
            ariaLabel={`Ask Mindy about ${med.name}`}
            message={`Questions about ${med.name}: dosing, side effects, and what to monitor for CDR 2.`}
          />
        </div>
      </div>
    </div>
  )
}

function NotTakingPaths({
  medName,
  note,
  onNoteChange,
  onMissedToday,
  onStopped,
}: {
  medName: string
  note: string
  onNoteChange: (v: string) => void
  onMissedToday: () => void
  onStopped: () => void
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm" className="rounded-pill">
          Not taking
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Choose what happened</AlertDialogTitle>
          <AlertDialogDescription>
            Select the best option for {medName}. You can leave an optional note for context.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Tabs defaultValue="missed-today" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="missed-today">Didn’t take today</TabsTrigger>
            <TabsTrigger value="stopped">No longer taking</TabsTrigger>
          </TabsList>

          {/* Missed today — primary path */}
          <TabsContent value="missed-today" className="mt-4 space-y-3">
            <p className="text-sm text-brand-primary">
              Mark today’s dose as missed. Optionally add a short note about why (e.g., nausea, forgot, ran out).
            </p>
            <Textarea
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              placeholder="Add an optional note for the care team…"
              rows={4}
            />
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onMissedToday}>Confirm</AlertDialogAction>
            </AlertDialogFooter>
          </TabsContent>

          {/* No longer taking — secondary path */}
          <TabsContent value="stopped" className="mt-4 space-y-3">
            <p className="text-sm text-brand-primary">
              Notify the care team that this medication is no longer being taken. They may follow up with next steps.
            </p>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onStopped}>Notify care team</AlertDialogAction>
            </AlertDialogFooter>
          </TabsContent>
        </Tabs>
      </AlertDialogContent>
    </AlertDialog>
  )
}
