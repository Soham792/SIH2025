"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import { translations } from "./translations"

// Build resources from existing static translations object for quick migration
const resources = Object.fromEntries(
  Object.entries(translations).map(([lng, dict]) => [lng, { translation: dict as any }]),
)

// Add additional languages with basic translations
const additionalLanguages = {
  it: {
    // Italian
    login: "Accedi",
    logout: "Esci",
    dashboard: "Dashboard",
    govOfIndia: "Governo dell'India",
    touristSafetyPortal: "Portale di Sicurezza e Monitoraggio Turistico",
    tourist: "Turista",
    touristPolice: "Dipartimento di Polizia Turistica",
    languageNames: {
      en: "Inglese (English)",
      hi: "Hindi (हिन्दी)",
      bn: "Bengali (বাংলা)",
      te: "Telugu (తెలుగు)",
      ta: "Tamil (தமிழ்)",
      gu: "Gujarati (ગુજરાતી)",
      mr: "Marathi (मराठी)",
      es: "Spagnolo (Español)",
      fr: "Francese (Français)",
      de: "Tedesco (Deutsch)",
      zh: "Cinese (中文)",
      ja: "Giapponese (日本語)",
      ko: "Coreano (한국어)",
      ar: "Arabo (العربية)",
      ru: "Russo (Русский)",
      pt: "Portoghese (Português)",
      it: "Italiano",
      tr: "Turco (Türkçe)",
      id: "Indonesiano (Bahasa Indonesia)",
    },
  },
  tr: {
    // Turkish
    login: "Giriş Yap",
    logout: "Çıkış Yap",
    dashboard: "Kontrol Paneli",
    govOfIndia: "Hindistan Hükümeti",
    touristSafetyPortal: "Turist Güvenliği ve İzleme Portalı",
    tourist: "Turist",
    touristPolice: "Turist Polisi Departmanı",
    languageNames: {
      en: "İngilizce (English)",
      hi: "Hintçe (हिन्दी)",
      bn: "Bengalce (বাংলা)",
      te: "Telugu (తెలుగు)",
      ta: "Tamil (தமிழ்)",
      gu: "Gujarati (ગુજરાતી)",
      mr: "Marathi (मराठी)",
      es: "İspanyolca (Español)",
      fr: "Fransızca (Français)",
      de: "Almanca (Deutsch)",
      zh: "Çince (中文)",
      ja: "Japonca (日本語)",
      ko: "Korece (한국어)",
      ar: "Arapça (العربية)",
      ru: "Rusça (Русский)",
      pt: "Portekizce (Português)",
      it: "İtalyanca (Italiano)",
      tr: "Türkçe",
      id: "Endonezce (Bahasa Indonesia)",
    },
  },
  id: {
    // Indonesian
    login: "Masuk",
    logout: "Keluar",
    dashboard: "Dashboard",
    govOfIndia: "Pemerintah India",
    touristSafetyPortal: "Portal Keamanan dan Pemantauan Wisata",
    tourist: "Wisatawan",
    touristPolice: "Departemen Polisi Wisata",
    languageNames: {
      en: "Inggris (English)",
      hi: "Hindi (हिन्दी)",
      bn: "Bengali (বাংলা)",
      te: "Telugu (తెలుగు)",
      ta: "Tamil (தமிழ்)",
      gu: "Gujarati (ગુજરાતી)",
      mr: "Marathi (मराठी)",
      es: "Spanyol (Español)",
      fr: "Prancis (Français)",
      de: "Jerman (Deutsch)",
      zh: "Tionghoa (中文)",
      ja: "Jepang (日本語)",
      ko: "Korea (한국어)",
      ar: "Arab (العربية)",
      ru: "Rusia (Русский)",
      pt: "Portugis (Português)",
      it: "Italia (Italiano)",
      tr: "Turki (Türkçe)",
      id: "Bahasa Indonesia",
    },
  },
}

// Merge additional languages into resources
Object.entries(additionalLanguages).forEach(([lng, dict]) => {
  resources[lng] = { translation: dict as any }
})

// Initialize i18next once
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: "en",
      supportedLngs: Object.keys(resources),
      defaultNS: "translation",
      ns: ["translation"],
      detection: {
        order: ["localStorage", "navigator", "htmlTag"],
        caches: ["localStorage"],
        lookupLocalStorage: "preferred-language",
      },
      interpolation: {
        escapeValue: false,
      },
      returnNull: false,
      returnEmptyString: false,
      debug: false,
    })
}

export default i18n


