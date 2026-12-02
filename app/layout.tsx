import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SiteDataProvider } from "@/components/providers/site-data-provider"
import { defaultSiteData } from "@/lib/site-data"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "600", "700", "900"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
})

const siteName = `${defaultSiteData.brand.name} | Anuncios Luminosos en Reynosa`

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://adsaya.mx",
  ),
  title: {
    default: siteName,
    template: `%s | ${defaultSiteData.brand.name}`,
  },
  description:
    "Diseño, fabricación e instalación de letras 3D luminosas, cajas de luz, neón LED y señalización corporativa en Reynosa, Tamaulipas. Cotización gratis.",
  keywords:
    "letras 3D luminosas Reynosa, anuncios luminosos Reynosa, letreros LED Reynosa, cajas de luz Tamaulipas, neón LED Reynosa, señalización corporativa Reynosa, ADSAYA",
  authors: [{ name: defaultSiteData.brand.name }],
  creator: defaultSiteData.brand.name,
  icons: {
    icon: [
      { url: "/adsaya-icon.png", sizes: "512x512", type: "image/png" },
      { url: "/adsaya-icon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/adsaya-icon.png",
  },
  openGraph: {
    title: siteName,
    description: "Letras 3D, cajas de luz y neón LED en Reynosa, Tamaulipas.",
    type: "website",
    locale: "es_MX",
    siteName: defaultSiteData.brand.name,
    images: [
      {
        url: "/adsaya-og.jpg",
        width: 1200,
        height: 630,
        alt: "ADSAYA Anuncios Luminosos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: "Letras 3D, cajas de luz y neón LED en Reynosa, Tamaulipas.",
    images: ["/adsaya-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfairDisplay.variable} bg-[#050505]`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "ADSAYA Anuncios Luminosos",
              description:
                "Especialistas en letras 3D luminosas, cajas de luz y anuncios exteriores en Reynosa, Tamaulipas.",
              telephone: defaultSiteData.brand.phone,
              email: defaultSiteData.brand.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Reynosa",
                addressRegion: "Tamaulipas",
                addressCountry: "MX",
              },
              areaServed: "Reynosa, Tamaulipas y alrededores",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "19:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "10:00",
                  closes: "14:00",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#050505] text-white">
        <SiteDataProvider>{children}</SiteDataProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
