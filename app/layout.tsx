import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aurora Cafe | Where Heritage Flavors Meet Modern Artistry',
  description: 'Experience the perfect blend of vintage charm and modern elegance at Aurora Cafe. Discover our artisan coffee, gourmet dishes, and warm atmosphere.',
  keywords: ['cafe', 'coffee', 'restaurant', 'brunch', 'artisan coffee', 'gourmet food'],
  authors: [{ name: 'PixelCraft Studios' }],
  openGraph: {
    title: 'Aurora Cafe | Premium Coffeehouse Experience',
    description: 'Where heritage flavors meet modern artistry. Discover our artisan coffee and gourmet dishes.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#4A2C2A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
