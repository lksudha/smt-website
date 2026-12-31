import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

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
  // Proves ownership to Google Search Console. Keep it, or verification lapses.
  verification: {
    google: "gMomtxJjERLc61JOQOXKk97w3SLCgnsW7gzJKy8p44E",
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

      </body>
    </html>
  )
}