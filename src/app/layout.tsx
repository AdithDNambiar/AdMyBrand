import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Premium Landing Page",
  description: "Sell your SaaS or service with style!",
  icons: {
    icon: "/logo.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-primary text-white">{children}</body>
    </html>
  )
}
