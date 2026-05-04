import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Suspension Insurance — Backup Payment Processor Switcher',
  description: 'Automated failover system that switches to backup payment processors when Stripe suspends your account. Never lose a sale again.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45b5b496-26e4-4ad9-9fbc-25aa6a7db6b9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
