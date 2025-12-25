import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: 'EcoLearn India | AI-Powered Waste Management Learning',
  description: 'Master waste management with AI-powered chat, visual scanning, and interactive games. Built on India\'s SWM Rules 2016 for a cleaner, greener future.',
  keywords: ['waste management', 'recycling', 'composting', 'SWM Rules 2016', 'India', 'sustainability', 'AI learning'],
  authors: [{ name: 'EcoLearn India' }],
  openGraph: {
    title: 'EcoLearn India | AI-Powered Waste Management Learning',
    description: 'Master waste management with AI-powered chat, visual scanning, and interactive games.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoLearn India',
    description: 'AI-Powered Waste Management Learning Platform',
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
