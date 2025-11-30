"use client"

import type React from "react"

import { useId, useMemo, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AtSign, Check, Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react"

type FormErrors = {
  email?: string
  password?: string
  form?: string
}

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [remember, setRemember] = useState(true)
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [email, setEmail] = useState("sarah.care@example.com")
  const [password, setPassword] = useState("MindspanDemo!2025")
  const router = useRouter()

  const emailId = useId()
  const passwordId = useId()
  const emailHintId = useMemo(() => `${emailId}-hint`, [emailId])
  const passwordHintId = useMemo(() => `${passwordId}-hint`, [passwordId])
  const formErrorId = "form-error"

  useEffect(() => {
    try {
      const remembered = localStorage.getItem("remember_me")
      const em = localStorage.getItem("remembered_email")
      const pw = localStorage.getItem("remembered_password")
      if (remembered === "true" && em && pw) {
        setEmail(em)
        setPassword(pw)
      }
    } catch {
      // no-op: storage unavailable
    }
  }, [])

  function validate(): FormErrors {
    const errs: FormErrors = {}
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!emailOk) errs.email = "Enter a valid email address."
    if (password.trim().length < 8) errs.password = "Password must be at least 8 characters."
    return errs
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (pending) return
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length > 0) {
      // Move focus to the first error input
      if (v.email) document.getElementById(emailId)?.focus()
      else if (v.password) document.getElementById(passwordId)?.focus()
      return
    }
    setPending(true)
    // Demo: simulate auth call
    setTimeout(() => {
      setPending(false)
      // Persist remember me preference locally for demo
      try {
        localStorage.setItem("remember_me", String(remember))
        if (remember) {
          // Demo only: do not store passwords like this in production.
          localStorage.setItem("remembered_email", email)
          localStorage.setItem("remembered_password", password)
        } else {
          localStorage.removeItem("remembered_email")
          localStorage.removeItem("remembered_password")
        }
      } catch {}
      router.push("/experience-selection")
    }, 950)
  }

  function onPasswordKey(event: React.KeyboardEvent<HTMLInputElement>) {
    setCapsLock(event.getModifierState("CapsLock"))
  }

  return (
    <div className="w-full lg:grid lg:min-h-[100vh] lg:grid-cols-2 xl:min-h-[100vh] bg-brand-neutral-lighter">
      {/* Brand panel */}
      <aside className="relative hidden lg:flex items-center justify-center p-10 bg-brand-primary">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          {/* soft radial decor */}
          <div className="absolute -top-24 -left-24 size-[360px] rounded-full bg-white" />
          <div className="absolute -bottom-20 -right-28 size-[420px] rounded-full bg-white" />
        </div>
        <div className="relative z-10 max-w-md text-white space-y-6">
          <div className="flex items-center gap-3">
            <img src="/images/design-mode/Logo%20green%402x.png" alt="Mindspan" className="h-7 w-auto" />
          </div>
          <h1 className="text-3xl leading-tight">Manage your cognitive care journey—simply and securely.</h1>
          <ul className="space-y-3 text-brand-soft-white">
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-white">
                <Check className="h-4 w-4" />
              </span>
              View care plans, appointments, and assessments in one place.
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-white">
                <Check className="h-4 w-4" />
              </span>
              HIPAA‑conscious and privacy‑first by design.
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-white">
                <Check className="h-4 w-4" />
              </span>
              Helpful guidance from Mindy along the way.
            </li>
          </ul>
        </div>
      </aside>

      {/* Form panel — image background with subtle overlay and tagline */}
      <section
        className="relative flex min-h-[100vh] items-center justify-center py-10 px-4 bg-center bg-cover"
        style={{
          backgroundImage: "url(/images/mvh-a-female-doctor-sitting-with-an-older-patient.jpeg)", // brand visual
          backgroundPosition: "right center",
        }}
      >
        {/* Soft wash to ensure high readability over colorful image */}
        <div className="absolute inset-0 bg-white/72 md:bg-white/60 backdrop-blur-[1.5px]" aria-hidden="true" />
        {/* Gentle brand-tinted gradient from top-left for depth */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-brand-neutral-lighter/30 via-transparent to-transparent bg-brand-primary-light"
          aria-hidden="true"
        />

        {/* Form card sits above overlays */}
        <div className="relative z-10 w-full flex justify-center">
          <Card className="w-full max-w-md rounded-xl border bg-white shadow-sm">
            <CardHeader className="space-y-2 text-center">
              <CardTitle className="text-2xl text-brand-primary font-sans font-medium">
                Sign in to your portal
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Use your email and password. You can also sign in with Google or request a magic link.
              </CardDescription>
            </CardHeader>

            {/* Keep the rest of the existing CardContent form unchanged */}
            {/* BEGIN existing CardContent */}
            <CardContent className="grid gap-5">
              {Boolean(errors.form) && (
                <Alert variant="destructive" role="alert" aria-live="assertive" id={formErrorId}>
                  <AlertTitle>There was a problem</AlertTitle>
                  <AlertDescription>{errors.form}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={onSubmit} noValidate aria-describedby={errors.form ? formErrorId : undefined}>
                <div className="grid gap-4">
                  {/* Email */}
                  <div className="grid gap-2">
                    <Label htmlFor={emailId}>Email</Label>
                    <div className="relative">
                      <Input
                        id={emailId}
                        type="email"
                        inputMode="email"
                        placeholder="m@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={`${emailHintId}${errors.email ? ` ${emailId}-error` : ""}`}
                        className="bg-brand-light-gray pr-10"
                        disabled={pending}
                        data-prefilled={email !== ""}
                      />
                      <AtSign className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-gray" />
                    </div>
                    <p id={emailHintId} className="text-[12px] text-muted-foreground">
                      Use the email associated with your Mindspan account.
                    </p>
                    {errors.email && (
                      <p id={`${emailId}-error`} className="text-[12px] text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor={passwordId}>Password</Label>
                      <Link href="#" className="ml-auto inline-block text-sm underline underline-offset-4">
                        Forgot password?
                      </Link>
                    </div>

                    <div className="relative">
                      <Input
                        id={passwordId}
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyUp={onPasswordKey}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={`${passwordHintId}${errors.password ? ` ${passwordId}-error` : ""}${capsLock ? ` ${passwordId}-caps` : ""}`}
                        className="bg-brand-light-gray pr-20"
                        disabled={pending}
                        data-prefilled={password !== ""}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        disabled={pending}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p id={passwordHintId} className="text-[12px] text-muted-foreground">
                      At least 8 characters.
                    </p>
                    {capsLock && (
                      <p id={`${passwordId}-caps`} className="text-[12px] text-amber-700">
                        Caps Lock is on.
                      </p>
                    )}
                    {errors.password && (
                      <p id={`${passwordId}-error`} className="text-[12px] text-red-600">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Remember me */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="remember"
                        checked={remember}
                        onCheckedChange={(v) => setRemember(Boolean(v))}
                        disabled={pending}
                      />
                      <Label htmlFor="remember" className="text-sm text-brand-primary">
                        Remember me
                      </Label>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-brand-gray">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Private & HIPAA‑conscious
                    </div>
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    className="h-11 rounded-pill bg-brand-secondary hover:bg-brand-secondary/90 text-white"
                    disabled={pending}
                  >
                    {pending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Signing in…
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Sign In
                      </>
                    )}
                  </Button>

                  {/* SSO / alternatives */}
                  <div className="space-y-4">
                    <Separator />
                    <div className="grid gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11 rounded-pill border-brand-secondary text-brand-secondary hover:bg-brand-secondary/10 bg-transparent"
                        disabled={pending}
                        onClick={() => alert("Connect Google OAuth in a future step.")}
                      >
                        Continue with Google
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        className="h-11 rounded-pill text-brand-primary hover:bg-brand-neutral-light/60"
                        disabled={pending}
                        onClick={() => alert("Send a magic link in a future step.")}
                      >
                        Email me a magic link
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Live region for pending */}
                <p className="sr-only" role="status" aria-live="polite">
                  {pending ? "Signing in" : "Idle"}
                </p>
              </form>

              <p className="text-xs text-muted-foreground text-center">
                Need help?{" "}
                <a className="underline" href="mailto:support@mindspan.com">
                  support@mindspan.com
                </a>
              </p>
            </CardContent>
            {/* END existing CardContent */}
          </Card>
        </div>
      </section>
    </div>
  )
}
