import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://securescope-ai.vercel.app"),
  title: 'SecureScope AI — AI-Powered Python Vulnerability Scanner',
  description: 'AI-powered Python vulnerability scanner with 3-phase analysis: ensemble ML (ANN, XGBoost, LightGBM), BiLSTM sequence models, and CodeBERT + RAG explanations. Detect SQL injection, hardcoded secrets, command injection, and more.',
  generator: 'v0.app',
  alternates: {
    canonical: 'https://securescope-ai.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://securescope-ai.vercel.app',
    siteName: 'SecureScope AI',
    title: 'SecureScope AI — AI-Powered Python Vulnerability Scanner',
    description: 'AI-powered Python vulnerability scanner with 3-phase analysis: ensemble ML (ANN, XGBoost, LightGBM), BiLSTM sequence models, and CodeBERT + RAG explanations.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SecureScope AI — AI-Powered Python Vulnerability Scanner Preview Card',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SecureScope AI — AI-Powered Python Vulnerability Scanner',
    description: 'AI-powered Python vulnerability scanner with 3-phase analysis: ensemble ML (ANN, XGBoost, LightGBM), BiLSTM sequence models, and CodeBERT + RAG explanations.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body
        className={`${_inter.variable} ${_geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
