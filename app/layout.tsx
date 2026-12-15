import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vasu Kapoor',
  description: 'Software engineer, AI reviewer and evaluator. I use Docker and Terminal-Bench to build and review coding evaluation tasks for AI training.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff' }

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className="bg-background"><body className="font-sans text-foreground antialiased">{children}</body></html>
}
