import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Twitter Search',
  description: 'AI-powered Twitter search with intelligent query generation and automated refinement',
  keywords: ['Twitter', 'AI', 'Search', 'Social Media', 'Analytics'],
  authors: [{ name: 'AI Twitter Search' }],
  openGraph: {
    title: 'AI Twitter Search',
    description: 'AI-powered Twitter search with intelligent query generation and automated refinement',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Twitter Search',
    description: 'AI-powered Twitter search with intelligent query generation and automated refinement',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background">
            {children}
          </div>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '1px solid hsl(var(--border))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}