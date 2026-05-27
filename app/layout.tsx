import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/lenis-provider"
import ClickSpark from "@/components/click-spark"
import { LanguageProvider } from "@/lib/language-context"
import { translations } from "@/lib/content"
import "./globals.css"

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const _jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

// La metadata usa el idioma por defecto (EN). El cambio de idioma es client-side.
const defaultContent = translations["en"]

export const metadata: Metadata = {
  title: defaultContent.metadata.title,
  description: defaultContent.metadata.description,
  keywords: defaultContent.metadata.keywords,
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#AFFF00",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <LanguageProvider>
          <ClickSpark
            sparkColor="#AFFF00"
            sparkSize={12}
            sparkRadius={20}
            sparkCount={8}
            duration={400}
            easing="ease-out"
          >
            <LenisProvider>{children}</LenisProvider>
          </ClickSpark>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
