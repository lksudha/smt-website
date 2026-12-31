type ShareImage = { url: string; alt: string }

// A page's `openGraph` replaces the root one, so each page repeats the site fields.
export function openGraph(url: string, image?: ShareImage) {
  return {
    siteName: "Sai Murugan Trust",
    locale: "en_IN",
    type: "website" as const,
    url,
    ...(image && { images: [{ ...image, width: 1200, height: 675 }] }),
  }
}
