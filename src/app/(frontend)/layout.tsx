import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './styles.css'

const siteUrl = process.env.NEXT_PUBLIC_URL || 'https://ryderszone.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Ryderszone™ — Anti-Bureaucracy Drop 001',
  description: 'Anti-Bureaucracy Racing Dad Cap. Limited streetwear release.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Ryderszone™ — Anti-Bureaucracy Drop 001',
    description: 'Anti-Bureaucracy Racing Dad Cap. Limited streetwear release.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
