"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { translations, type Language, type SiteContent } from "@/lib/content"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: SiteContent
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: translations["en"],
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

/** Hook para acceder al idioma activo y a todo el contenido traducido. */
export function useContent() {
  return useContext(LanguageContext)
}
