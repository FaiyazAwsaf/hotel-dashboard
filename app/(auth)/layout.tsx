"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Check, Info, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { useMounted } from "@/hooks/use-mounted"

import { BrandLockup, DemoBadge } from "@/components/shell/brand"
import { StatusTag } from "@/components/motion/status-tag"
import { cn } from "@/lib/utils"
import { useLocale } from "@/lib/i18n/provider"
import { LOCALE_META, type Locale } from "@/lib/i18n/config"
import { useDataset, useTenant } from "@/lib/data"
import { demoToday, isoDay } from "@/lib/demo-time"
import type { TagHue } from "@/lib/types"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { t, locale, setLocale, num, pct } = useLocale()
  const { setTheme, resolvedTheme } = useTheme()
  const mounted = useMounted()
  const tenant = useTenant()
  const data = useDataset()

  const today = React.useMemo<
    { id: string; label: string; value: number; hue: TagHue }[]
  >(() => {
    const day = isoDay(demoToday())
    const live = data.reservations.filter(
      (r) => r.status !== "cancelled" && r.status !== "noShow"
    )
    return [
      {
        id: "arrivals",
        label: t("auth.hero.arrivals"),
        value: live.filter((r) => r.checkIn.startsWith(day)).length,
        hue: "blue",
      },
      {
        id: "departures",
        label: t("auth.hero.departures"),
        value: live.filter((r) => r.checkOut.startsWith(day)).length,
        hue: "green",
      },
      {
        id: "workOrders",
        label: t("auth.hero.openWorkOrders"),
        value: data.workOrders.filter((w) => w.state !== "completed").length,
        hue: "rose",
      },
      {
        id: "unread",
        label: t("auth.hero.unreadMessages"),
        value: data.conversations.reduce((sum, c) => sum + c.unread, 0),
        hue: "amber",
      },
    ]
  }, [data, t])

  // The last seven days of occupancy; today is the highlighted bar.
  const week = data.kpis[0].spark.slice(-7)
  const weekMax = Math.max(...week, 1)

  const property = tenant.name[locale]

  return (
    <div className="flex h-svh w-full overflow-hidden bg-background">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-3 px-6 sm:px-10">
          <BrandLockup />
          <DemoBadge className="hidden sm:inline-flex" />
          <div className="ml-auto flex items-center gap-1.5">
            <div className="flex h-7 items-center rounded-lg border border-border bg-card p-0.5">
              {(["en", "bn"] as Locale[]).map((code) => (
                <button
                  key={code}
                  onClick={() => setLocale(code)}
                  className={cn(
                    "h-full rounded-md px-2 text-[0.78125rem] font-medium transition-colors",
                    locale === code
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {LOCALE_META[code].nativeLabel}
                </button>
              ))}
            </div>
            <button
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              title={t("shell.toggleTheme")}
              className="flex size-7 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="size-3.5" />
              ) : (
                <Moon className="size-3.5" />
              )}
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-8">
          {children}
          <p className="flex w-full max-w-[340px] items-center gap-2 rounded-xl border border-dashed border-warning/60 bg-warning/10 px-3 py-2.5 text-[0.78125rem] text-foreground/80">
            <Info className="size-3.5 shrink-0 text-warning" />
            {t("auth.hero.fictional")}
          </p>
        </div>

        <footer className="flex h-12 shrink-0 items-center justify-between px-6 text-[0.78125rem] text-muted-foreground sm:px-10">
          <a
            href="https://uvtrinfotech.com/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {t("brand.vendor")}
          </a>
          <span>{t("brand.name")}</span>
        </footer>
      </div>

      {/* Right panel — the brand's sky gradient, with the property's own live figures */}
      <aside className="bg-sky relative m-3 hidden w-[48%] max-w-[720px] shrink-0 overflow-hidden rounded-3xl text-white lg:block">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-white/10"
        />
        <div className="relative flex h-full flex-col justify-center gap-6 px-12 py-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-[0.8125rem] font-semibold text-white/85">
              {t("auth.hero.kicker", { property })}
            </div>
            <h2 className="mt-3 max-w-[30rem] text-[1.75rem] leading-tight font-semibold tracking-tight">
              {t("auth.hero.title", { property })}
            </h2>
            <ul className="mt-5 grid gap-2.5 text-[0.8125rem] text-white/95">
              {(["point1", "point2", "point3"] as const).map((key) => (
                <li key={key} className="flex items-center gap-2.5">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-white/25">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {t(`auth.hero.${key}`)}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="grid max-w-[34rem] grid-cols-[1.3fr_1fr] gap-4 text-card-foreground"
          >
            <div className="rounded-2xl bg-card p-4 shadow-xl shadow-black/10">
              <div className="flex items-center justify-between">
                <span className="text-[0.8125rem] font-semibold">
                  {t("auth.hero.today")}
                </span>
                <span className="text-[0.78125rem] text-muted-foreground">
                  {tenant.city[locale]}
                </span>
              </div>
              <ul className="mt-3 grid gap-2.5">
                {today.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 text-[0.8125rem]"
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ background: `var(--hue-${item.hue})` }}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {item.label}
                    </span>
                    <StatusTag hue={item.hue}>{num(item.value)}</StatusTag>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-2xl bg-card p-4 shadow-xl shadow-black/10">
              <div className="flex items-center justify-between">
                <span className="text-[0.8125rem] font-semibold">
                  {t("auth.hero.occupancy")}
                </span>
                <span className="text-[0.78125rem] text-muted-foreground">
                  {t("auth.hero.thisWeek")}
                </span>
              </div>
              <div className="mt-1 text-lg font-semibold tracking-tight">
                {pct(week[week.length - 1], 0)}
              </div>
              <div className="mt-2 flex min-h-20 flex-1 items-end gap-1.5">
                {week.map((value, index) => (
                  <span
                    key={index}
                    className={cn(
                      "flex-1 rounded-md",
                      index === week.length - 1 ? "bg-primary" : "bg-accent"
                    )}
                    style={{
                      height: `${Math.max(12, (value / weekMax) * 100)}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </aside>
    </div>
  )
}
