import { cn } from "@/lib/utils"

type Props = {
  className?: string
  tone?: "primary" | "light"
}

/**
 * Decorative radial circles used behind content to mirror the login/experience pages.
 * Place inside a relative container.
 */
export function BrandBackdrop({ className, tone = "light" }: Props) {
  const base =
    tone === "primary"
      ? "bg-brand-primary/10"
      : "bg-white"
  const opacity = tone === "primary" ? "opacity-10" : "opacity-60"

  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden="true">
      <div className={cn("absolute -top-24 -left-24 size-[360px] rounded-full", base, opacity)} />
      <div className={cn("absolute -bottom-20 -right-28 size-[420px] rounded-full", base, opacity)} />
    </div>
  )
}
