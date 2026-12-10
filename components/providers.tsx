"use client"

import * as React from "react"
import { Toaster } from "sonner"

import { ThemeProvider } from "@/components/theme-provider"
import { UiScaleProvider } from "@/components/shell/ui-scale"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DataProvider } from "@/lib/data"
import { LocaleProvider } from "@/lib/i18n/provider"
import { PrintProvider } from "@/lib/print"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="light" enableSystem={false}>
      <LocaleProvider>
        <DataProvider>
          <TooltipProvider delay={200}>
            <UiScaleProvider />
            <PrintProvider>{children}</PrintProvider>
            <Toaster
              position="bottom-right"
              // Sonner sets its own system font stack, which has no Bangla
              // in most browsers; use the app's fonts instead.
              style={{ fontFamily: "inherit" }}
              toastOptions={{
                classNames: {
                  toast:
                    "!rounded-lg !border-border !bg-popover !text-popover-foreground !text-[0.8125rem]",
                },
              }}
            />
          </TooltipProvider>
        </DataProvider>
      </LocaleProvider>
    </ThemeProvider>
  )
}
