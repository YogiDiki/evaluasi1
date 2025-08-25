import './globals.css'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Evaluasi Supervisor',
  description: 'Aplikasi Penilaian Supervisor',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-red-900 text-gray-100">
        <header className="max-w-5xl mx-auto p-4 flex items-center gap-3">
          <div className="w-8 h-8 relative">
            <Image src="https://picsum.photos/seed/pencil/64" alt="Logo" fill className="rounded" />
          </div>
          <span className="text-sm text-white">Assessment Platform</span>
        </header>
        {children}
      </body>
    </html>
  )
}


