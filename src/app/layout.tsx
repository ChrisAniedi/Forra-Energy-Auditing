import type { Metadata, Viewport } from 'next'

import './globals.css'



export const metadata: Metadata = {
  title: 'Solar Energy Audit · Forra Energy',
  description: "Nigeria's most accurate solar sizing tool. Calculate the perfect inverter, battery, and panels for your home or business — free, instant, engineer-grade.",
  keywords: ['solar calculator Nigeria', 'inverter sizing', 'battery backup', 'solar panels Nigeria', 'energy audit'],
  openGraph: {
    title: 'Solar Energy Audit · Forra Energy',
    description: 'Instant solar system sizing for Nigerian homes & businesses.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1A7A4A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      <body className="antialiased bg-[#F5F7FA] text-neutral-900">{children}</body>
    </html>
  )
}
