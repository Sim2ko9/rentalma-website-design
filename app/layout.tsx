import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-sans',
})

export const metadata: Metadata = {
  title: 'Rentalma, Kompletná správa nehnuteľností bez starostí',
  description:
    'Vlastníte nehnuteľnosť? Nechajte správu na profesionálov a užívajte si čas s tými, na ktorých záleží.',
  icons: {
    icon: '/images/rentalma-logo.png',
    apple: '/images/rentalma-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f9f8f3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sk" className={`${geistSans.variable} light bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
