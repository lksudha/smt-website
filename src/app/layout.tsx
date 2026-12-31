import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import JsonLd from "@/components/seo/JsonLd"
import { trustSchema } from "@/lib/schema"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.saimurugantrust.org"),
  title: "Sai Murugan Trust | Temple & Community Hall, Kodambakkam",
  description:
    "Sai Murugan Trust in Kodambakkam, Chennai preserves Vedic traditions through spiritual ceremonies, cultural programs, and community engagement since 1997.",
  openGraph: {
    siteName: "Sai Murugan Trust",
    locale: "en_IN",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>

        <Header />

        <main>{children}</main>

        <Footer />

        <JsonLd data={trustSchema} />

      </body>
    </html>
  )
}