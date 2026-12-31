import Hero from "@/components/mdx/Hero"
import Section from "@/components/mdx/Section"
import TextLink from "@/components/mdx/TextLink"
import Photo from "@/components/mdx/Photo"

export function useMDXComponents() {
  return {
    Hero,
    Section,
    a: TextLink,
    Photo,
  }
}