import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Islandzki: ?wiczenia interaktywne',
  description: 'Ucz si? islandzkiego przez interaktywne ?wiczenia',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <nav className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold text-xl text-primary">Islandzki</Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/quiz" className="hover:text-primary">S?ownictwo</Link>
              <Link href="/conjugation" className="hover:text-primary">Odmiana czasownik?w</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mt-16 border-t bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500">
            ? {new Date().getFullYear()} Islandzki: ?wiczenia. Post?py zapisywane lokalnie.
          </div>
        </footer>
      </body>
    </html>
  )
}
