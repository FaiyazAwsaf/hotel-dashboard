"use client"

import * as React from "react"

import {
  AppSidebar,
  SIDEBAR_FOLD,
  SIDEBAR_W,
  SIDEBAR_W_COLLAPSED,
} from "@/components/shell/app-sidebar"
import { CommandPalette } from "@/components/shell/command-palette"
import { CopilotDock } from "@/components/shell/copilot-dock"
import { Topbar } from "@/components/shell/topbar"
import { useUi } from "@/lib/store"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const collapsed = useUi((state) => state.sidebarCollapsed)
  const uiScale = useUi((state) => state.uiScale)
  const pageRef = React.useRef<HTMLDivElement>(null)
  const wasCollapsed = React.useRef(collapsed)

  // The page is already laid out at its new width. Shift it back to where it
  // was and let it glide: a transform only, so nothing is laid out per frame.
  React.useLayoutEffect(() => {
    if (wasCollapsed.current === collapsed) return
    wasCollapsed.current = collapsed
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const shift = (SIDEBAR_W - SIDEBAR_W_COLLAPSED) * uiScale
    pageRef.current?.animate(
      [
        { transform: `translateX(${collapsed ? shift : -shift}px)` },
        { transform: "translateX(0)" },
      ],
      SIDEBAR_FOLD
    )
  }, [collapsed, uiScale])

  return (
    <div className="flex h-svh w-full overflow-hidden bg-background">
      <AppSidebar />
      <div
        ref={pageRef}
        className="relative flex min-w-0 flex-1 flex-col bg-background shadow-[-1px_0_0_var(--sidebar-border)]"
      >
        <Topbar />
        {/* The page transition lives in template.tsx — see the note there. */}
        <main className="min-h-0 flex-1 overflow-hidden">{children}</main>
      </div>
      <CopilotDock />
      <CommandPalette />
    </div>
  )
}
