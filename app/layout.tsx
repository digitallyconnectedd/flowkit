import type { Metadata } from 'next'
import { Inter, Geist_Mono, Fraunces } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })

export const metadata: Metadata = {
  title: {
    default: 'FlowKit - Digital Productivity Tools & Templates',
    template: '%s | FlowKit',
  },
  description: 'Premium digital productivity tools, templates, Notion dashboards, planners, and swipe files to boost your workflow.',
  keywords: ['productivity', 'templates', 'notion', 'planners', 'digital products', 'workflow'],
  authors: [{ name: 'FlowKit' }],
  creator: 'FlowKit',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'FlowKit',
    title: 'FlowKit - Digital Productivity Tools & Templates',
    description: 'Premium digital productivity tools, templates, Notion dashboards, planners, and swipe files to boost your workflow.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FlowKit - Digital Productivity Tools & Templates',
    description: 'Premium digital productivity tools, templates, Notion dashboards, planners, and swipe files to boost your workflow.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        <Toaster position="bottom-right" richColors />
        <Analytics />
      </body>
    </html>
  )
}
