import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Flave Café & Bistro',
  description: 'Discover Flave Café & Bistro: relaxed breakfasts, generous lunches, coffee, and cocktails in a welcoming open-air setting.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/logo-white.png', media: '(prefers-color-scheme: light)' },
      { url: '/images/IMG_8738.jpeg', media: '(prefers-color-scheme: dark)' },
      { url: '/images/IMG_8738.jpeg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f5ee',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
