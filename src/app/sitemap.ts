import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const BASE_URL = "https://www.saimurugantrust.org"

const ROUTES = [
  "/",
  "/about",
  "/contact",
  "/donations",
  "/events",
  "/gallery",
  "/hall-booking",
  "/temple",
  "/vedic-functions",
  "/vedic-functions/sashtiapthapoorthi",
  "/vedic-functions/sathabishegam",
  "/vedic-functions/seemantham",
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: route === "/" ? BASE_URL : `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }))
}
