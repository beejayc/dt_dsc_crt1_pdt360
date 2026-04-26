import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Product 360 — Full Spectrum Product Manager CoPilot',
  description: 'A PM-driven agent pipeline that turns raw product context into PRDs, research, roadmaps, and decks.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <header className="h-14 border-b border-gray-200 bg-white flex items-center px-6 gap-3 sticky top-0 z-20">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <span
              aria-hidden
              className="w-7 h-7 rounded-md bg-brand-600 text-white flex items-center justify-center text-[11px] font-bold tracking-tight group-hover:bg-brand-700 transition-colors"
            >
              360
            </span>
            <span className="font-semibold text-gray-900 text-[15px] tracking-tight">
              Product 360
            </span>
          </Link>
          <span className="text-gray-300">·</span>
          <span className="text-[15px] font-medium text-gray-600 hidden sm:inline">
            Full Spectrum PM CoPilot
          </span>
        </header>
        <main className="min-h-[calc(100vh-3.5rem)]">{children}</main>
      </body>
    </html>
  )
}
