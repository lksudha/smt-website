// Structured data. Only facts the trust has supplied or confirmed belong here.
import { PHONE_TEL, MAPS_URL } from "@/lib/contact"

const BASE = "https://www.saimurugantrust.org"
const TRUST_ID = `${BASE}/#trust`
const TEMPLE_ID = `${BASE}/temple#temple`
const NAME = "Sai Murugan Trust"
const PHONE = PHONE_TEL.replace("tel:", "")
const IMAGE = `${BASE}/share/temple.jpg`

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "19, Vathiyar Thottam, Main Rd, Rangarajapuram, Kodambakkam",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  postalCode: "600024",
  addressCountry: "IN",
}

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": TRUST_ID,
  name: NAME,
  url: BASE,
  image: IMAGE,
  telephone: PHONE,
  address: ADDRESS,
}

// For the home page, which shows the founding year.
export const trustSchema = { ...organisation, foundingDate: "1997" }

// For /contact, which also lists the two mobile numbers.
export const contactSchema = {
  ...organisation,
  contactPoint: [PHONE, "+919962456725", "+919841164222"].map((telephone) => ({
    "@type": "ContactPoint",
    contactType: "enquiries",
    telephone,
  })),
}

export const templeSchema = {
  "@context": "https://schema.org",
  "@type": "HinduTemple",
  "@id": TEMPLE_ID,
  name: NAME,
  url: `${BASE}/temple`,
  image: IMAGE,
  telephone: PHONE,
  address: ADDRESS,
  geo: { "@type": "GeoCoordinates", latitude: 13.0474062, longitude: 80.2213724 },
  hasMap: MAPS_URL,
  // Keep in step with OPENING_HOURS in contact.ts.
  openingHoursSpecification: [
    ["06:30", "10:30"],
    ["17:30", "20:30"],
  ].map(([opens, closes]) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens,
    closes,
  })),
}

export function ceremonyBreadcrumbs(name: string, slug: string) {
  const trail = [
    ["Home", BASE],
    ["Vedic Functions", `${BASE}/vedic-functions`],
    [name, `${BASE}/vedic-functions/${slug}`],
  ]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([label, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item,
    })),
  }
}
