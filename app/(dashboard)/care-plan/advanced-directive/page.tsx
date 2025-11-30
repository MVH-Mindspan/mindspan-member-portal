import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileSignature, ArrowLeft, Download, UserPlus, ShieldCheck } from "lucide-react"
import { AskMindyLink } from "@/components/ask-mindy-link"

export default function AdvancedDirectiveDetailsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/caregiver">
          <Button variant="ghost" size="sm" className="px-2">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold text-brand-primary">Advanced Care Directive</h1>
      </div>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-brand-primary flex items-center gap-2">
            <FileSignature className="h-5 w-5 text-brand-primary-light" />
            Requires Signature
          </CardTitle>
          <CardDescription>
            Review and confirm preferences. You can sign digitally and invite additional signers if needed.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 space-y-3 text-sm text-brand-gray">
            <p>• Medical treatment preferences</p>
            <p>• Appointed healthcare proxy</p>
            <p>• Emergency and contact details</p>
            <p className="text-xs">A PDF copy will be stored in Health Records after signing.</p>
            <AskMindyLink
              message="I have questions about the Advanced Care Directive. What should I review and how does digital signing work in Mindspan?"
              label="Ask Mindy about this document"
            />
          </div>
          <div className="flex md:flex-col gap-2 md:justify-start justify-end">
            <Button className="rounded-pill bg-brand-secondary hover:bg-brand-secondary/90 text-white">
              Review & Sign
            </Button>
            <Button variant="outline" className="rounded-pill bg-transparent">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite co‑signer
            </Button>
            <Button variant="ghost" className="rounded-pill">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brand-primary" />
          <span className="text-sm text-brand-gray">
            Secure e‑signature is encrypted. You can update this document anytime from Care Plan.
          </span>
        </CardFooter>
      </Card>
    </div>
  )
}
