import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Vishnu A.S | Full Stack Developer",
  description: "Full Stack Developer specializing in React.js, React Native, Node.js, Express.js, and PostgreSQL. Nearly 3 years of experience building ERP, LMS, and enterprise applications.",
  openGraph: {
    title: "Vishnu A.S | Full Stack Developer",
    description: "Full Stack Developer specializing in React.js, React Native, Node.js, Express.js, and PostgreSQL.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
