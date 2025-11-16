import '@/styles/tailwind.css'
import type { Metadata } from 'next'
import { MeshBackground } from '@/components/mesh-background'

export const metadata: Metadata = {
  title: {
    template: '%s - Portfolio',
    default: 'Portfolio',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/css?f%5B%5D=switzer@400,500,600,700&amp;display=swap"
        />
      </head>
      <body className="bg-gray-900 text-gray-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
