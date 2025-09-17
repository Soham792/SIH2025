"use client"

import { useEffect, useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"
import { useTranslation } from "react-i18next"

interface LanguageSelectorProps {
  className?: string
}

export function LanguageSelector({ className }: LanguageSelectorProps) {
  const [mounted, setMounted] = useState(false)
  const { i18n } = useTranslation()
  const [currentLanguage, setCurrentLanguage] = useState<string>(i18n.language || "en")

  useEffect(() => {
    setMounted(true)
    const onChanged = (lng: string) => {
      setCurrentLanguage(lng)
    }
    i18n.on("languageChanged", onChanged)
    return () => {
      i18n.off("languageChanged", onChanged)
    }
  }, [i18n])

  if (!mounted) return null

  const languages = [
    "en", "hi", "bn", "te", "ta", "gu", "mr", 
    "es", "fr", "de", "zh", "ja", "ko", "ar", "ru", "pt",
    "it", "tr", "id"
  ]

  const getLanguageLabel = (lng: string) => {
    const names = i18n.getResource(lng, "translation", "languageNames") as Record<string, string> ||
      i18n.getResource("en", "translation", "languageNames") as Record<string, string> || {}
    return names?.[lng] || lng
  }

  const handleChange = async (lng: string) => {
    try {
      await i18n.changeLanguage(lng)
      setCurrentLanguage(lng)
      if (typeof window !== "undefined") {
        window.localStorage.setItem("preferred-language", lng)
      }
    } catch (error) {
      console.error("Language change failed:", error)
    }
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Globe className="w-4 h-4 text-gray-600" />
      <Select value={currentLanguage} onValueChange={handleChange}>
        <SelectTrigger className="w-48 border-2 border-orange-200 focus:border-orange-500">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-64 overflow-y-auto">
          {languages.map((lang) => (
            <SelectItem key={lang} value={lang}>
              {getLanguageLabel(lang)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
