'use client'

import './globals.css'
import { ThemeProvider } from '@/components/ui/theme-provider'
import { LenisProvider } from '@/lib/lenis-provider'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Moiz Khatri - Full Stack Developer</title>
        <meta name="description" content="Passionate full-stack developer crafting beautiful and functional web experiences with modern technologies." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LenisProvider>
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}