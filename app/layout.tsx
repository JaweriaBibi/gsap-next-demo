import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Header from "./components/Header"

export const metadata: Metadata = {
  title: "GSAP + Next.js Starter",
  description: "Smooth page-load, scroll, hover, and sliding menu animations",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-slate-900 antialiased min-h-screen">
        <Header />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  )
}
