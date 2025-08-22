import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Wplace Converter | Transform Images to Pixel Art",
  description:
    "Convert any image into pixel-perfect Wplace blueprints with official colors. Fast, private, and compliant—no bots. Create your plan in under a minute.",
  keywords: "wplace converter, pixel art, image converter, wplace colors, pixel art generator",
  authors: [{ name: "Wplace Converter" }],
  creator: "Wplace Converter",
  publisher: "Wplace Converter",
  robots: "index, follow",
  openGraph: {
    title: "Wplace Converter | Transform Images to Pixel Art",
    description:
      "Convert any image into pixel-perfect Wplace blueprints with official colors. Fast, private, and compliant—no bots.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wplace Converter | Transform Images to Pixel Art",
    description: "Convert any image into pixel-perfect Wplace blueprints with official colors.",
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
