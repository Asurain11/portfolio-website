import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })

export const metadata: Metadata = {
  title: "Abhijit Surain | Web Designer & Front-End Developer",
  description:
    "Premium interactive web experiences with advanced motion design, parallax effects, and elite front-end craftsmanship. Web Designer and Front-End Developer based in India.",
  keywords: ["Web Designer", "Front-End Developer", "React", "TypeScript", "Data Visualization", "UI/UX", "India"],
  authors: [{ name: "Abhijit Surain" }],
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Abhijit Surain | Web Designer & Front-End Developer",
    description:
      "Crafting premium interactive web experiences with advanced motion design and elite front-end craftsmanship.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0D0716",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
