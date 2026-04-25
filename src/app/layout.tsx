import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "JPGtoPDF - Convert Images to PDF Online Free",
  description: "Convert JPG, JPEG, PNG images to PDF online for free. Fast, secure, and easy to use. No registration required.",
  keywords: ["jpg to pdf", "image to pdf", "convert images", "online converter", "free pdf converter"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background">
        {children}
      </body>
    </html>
  )
}