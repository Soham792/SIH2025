import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Suspense } from "react"
import { I18nProvider } from "@/components/i18n-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "भारत सरकार - Tourist Safety Portal",
  description: "Government of India Tourist Safety & Monitoring Portal",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable}`}>
        <I18nProvider>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </I18nProvider>
      </body>
    </html>
  )
}
