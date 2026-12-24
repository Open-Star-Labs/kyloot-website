import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: {
    default: 'KYLOOT — Project website',
    template: '%s · KYLOOT',
  },
  description:
    'Project website for KYLOOT, a project by Open Star Labs. Currently in development.',
  icons: {
    icon: [
      { url: '/kyloot-website/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/kyloot-website/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/kyloot-website/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/kyloot-website/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F7F4' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} bg-background`}
    >
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
