import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter, Noto_Sans_Bengali } from "next/font/google"

import "./globals.css"
import { AppProviders } from "@/components/providers"
import { cn } from "@/lib/utils"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const fontBangla = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-bangla",
  display: "swap",
})

export const metadata: Metadata = {
  title: "UVTR Hotel ERP Demo — Hotel ERP, CRM & Omnichannel AI",
  description:
    "Interactive demo of a multi-property hotel operating system: front desk, revenue, CRM, omnichannel inbox and an AI that answers the phone, with made-up data. A product of UVTR InfoTech Ltd.",
  applicationName: "UVTR Hotel ERP Demo",
  authors: [{ name: "UVTR InfoTech Ltd.", url: "https://uvtrinfotech.com/" }],
  creator: "UVTR InfoTech Ltd.",
  publisher: "UVTR InfoTech Ltd.",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f18" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      // No `font-sans` utility here: it lands in the utilities layer and would
      // override the html[lang="bn"] Bangla face. The base layer sets it.
      className={cn(fontSans.variable, fontMono.variable, fontBangla.variable)}
    >
      <body className="bg-background text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
