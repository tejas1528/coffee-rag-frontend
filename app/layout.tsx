import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import StatusBanner from '@/components/StatusBanner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Coffee RAG - AI-Powered Brewing Recommendations',
  description: 'Find your perfect coffee brewing recipe with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StatusBanner />
        <div className="pt-10">
          {children}
        </div>
      </body>
    </html>
  )
}