import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const syne = Syne({ 
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'ARAN ANUNCIOS REYNOSA | Letras 3D y Anuncios Luminosos',
  description: 'Fabricacion e instalacion de letras 3D luminosas, cajas de luz, neon LED y senalizacion corporativa en Reynosa, Tamaulipas. +500 proyectos. Cotizacion gratis.',
  keywords: 'letras 3D luminosas Reynosa, anuncios exteriores Reynosa, letreros LED Reynosa, cajas de luz Tamaulipas, neon LED Reynosa, senalizacion corporativa Reynosa',
  authors: [{ name: 'ARAN ANUNCIOS REYNOSA' }],
  openGraph: {
    title: 'ARAN ANUNCIOS REYNOSA',
    description: 'Letras 3D y anuncios luminosos en Reynosa, Tamaulipas',
    type: 'website',
    locale: 'es_MX',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${syne.variable} bg-black`} data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "ARAN ANUNCIOS REYNOSA",
              "description": "Especialistas en letras 3D luminosas y anuncios exteriores en Reynosa",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Reynosa",
                "addressRegion": "Tamaulipas",
                "addressCountry": "MX"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "19:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "10:00",
                  "closes": "14:00"
                }
              ]
            })
          }}
        />
      </head>
      <body className="font-sans antialiased bg-black text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
