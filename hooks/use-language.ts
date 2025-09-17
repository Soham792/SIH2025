"use client"

import { useState, useEffect } from "react"
import type { Language } from "@/lib/translations"

export function useLanguage() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("preferred-language") as Language
    if (
      savedLanguage &&
      ["en", "hi", "bn", "te", "ta", "gu", "es", "fr", "de", "zh", "ja", "ko", "ar", "ru", "pt"].includes(savedLanguage)
    ) {
      setLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage)
    localStorage.setItem("preferred-language", newLanguage)
  }

  return { language, changeLanguage }
}
