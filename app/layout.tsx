import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Look & Like Interior - International Luxury Interior Design',
  description: 'Transform your space with world-class luxury interior design. Bespoke residential and commercial interiors crafted by award-winning designers.',
  keywords: 'luxury interior design, high-end interiors, bespoke design, residential design, commercial interiors, luxury curtains',
  authors: [{ name: 'Look & Like Interior' }],
  openGraph: {
    title: 'Look & Like Interior - International Luxury Interior Design',
    description: 'Transform your space with world-class luxury interior design.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Look & Like Interior',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Look & Like Interior - International Luxury Interior Design',
    description: 'Transform your space with world-class luxury interior design.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
