"use client"

import type { ReactNode } from "react"
import { Suspense } from "react"
import "@/lib/i18n"

export function I18nProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading translations...</div>}>
      {children}
    </Suspense>
  )
}


