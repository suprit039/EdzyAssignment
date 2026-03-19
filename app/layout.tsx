import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/context/Providers'
import { Navbar } from '@/components/Navbar'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'CanteenApp — School Canteen Ordering',
  description: 'Browse snacks, manage students, and place canteen orders with ease.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        <Providers>
          <Navbar />
          <div className="min-h-[calc(100vh-64px)]">
            {children}
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
