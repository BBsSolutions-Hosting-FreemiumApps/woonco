import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Schibsted_Grotesk } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' })

export const metadata: Metadata = {
  title: {
    default: 'Samenhuis.nl – Nieuws en aanbod over ecodorpen en woongroepen',
    template: '%s | Samenhuis.nl',
  },
  description:
    'Het laatste nieuws over ecodorpen, eco-communities en woongroepen in Nederland. Vind een woongroep, een vrije plek of medebouwers voor je initiatief.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1f3a2b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${schibsted.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#inhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:font-semibold focus:text-foreground focus:shadow-md"
        >
          Naar de inhoud
        </a>
        <SiteHeader />
        <div id="inhoud" tabIndex={-1} className="flex-1 scroll-mt-32 focus:outline-none">
          {children}
        </div>
        <SiteFooter />
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
