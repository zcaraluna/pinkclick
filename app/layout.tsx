import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PinkClick - Aurora Villalba | Estudio Fotográfico',
  description: 'Fotografía con estilo propio. Capturando emociones, historias y momentos que merecen ser recordados.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}

