"use client"

import Image from "next/image"

import { cn } from "@/lib/utils"
import { en } from "@/lib/i18n/en"
import { useLocale } from "@/lib/i18n/provider"

/** The brand mark and product name: "Signus" in ink, the product in cobalt. */
export function BrandLockup({
  compact = false,
  small = false,
  className,
}: {
  /** Mark only, for the collapsed sidebar. */
  compact?: boolean
  /** Smaller name that may wrap to two lines, for the narrow sidebar. */
  small?: boolean
  className?: string
}) {
  const { t } = useLocale()
  return (
    <span
      data-slot="brand"
      className={cn("flex min-w-0 items-center gap-2", className)}
    >
      <Image
        src="/brand/uvtr-mark.png"
        alt={t("brand.vendor")}
        width={192}
        height={192}
        loading="eager"
        className="size-[1.625rem] shrink-0"
      />
      {compact ? null : (
        <span
          className={cn(
            "text-[0.9375rem] font-bold tracking-[-0.013em] text-foreground",
            small ? "line-clamp-2 leading-tight" : "truncate"
          )}
        >
          {en.brand.mark}{" "}
          <span className="font-medium text-primary">{en.brand.product}</span>
        </span>
      )}
    </span>
  )
}

/** The lime "Demo environment" badge from the UVTR ERP demo. */
export function DemoBadge({ className }: { className?: string }) {
  const { t } = useLocale()
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-full bg-zest px-2.5 text-[0.6875rem] font-semibold whitespace-nowrap text-zest-foreground",
        className
      )}
    >
      {t("brand.demoEnvironment")}
    </span>
  )
}
