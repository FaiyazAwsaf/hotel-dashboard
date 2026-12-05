"use client"

import Image from "next/image"

import { cn } from "@/lib/utils"
import { useLocale } from "@/lib/i18n/provider"

/** The UVTR mark and product name: "UVTR" in ink, the product in cobalt. */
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
        className="size-[1.375rem] shrink-0"
      />
      {compact ? null : (
        <span
          className={cn(
            "font-bold tracking-tight text-foreground",
            small
              ? "line-clamp-2 text-[0.75rem] leading-tight"
              : "truncate text-[0.8125rem]"
          )}
        >
          {t("brand.mark")}{" "}
          <span className="font-medium text-primary">{t("brand.product")}</span>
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
