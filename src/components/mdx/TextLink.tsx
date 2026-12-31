import Link from "next/link"
import type { ComponentProps } from "react"

const CLASS_NAME = "text-orange-700 underline underline-offset-2"

export default function TextLink({ href = "", ...props }: ComponentProps<"a">) {
  // Phone numbers sit on consecutive lines, so give each a taller tap area.
  const className = href.startsWith("tel:")
    ? `${CLASS_NAME} inline-block py-2.5`
    : CLASS_NAME

  return href.startsWith("/") ? (
    <Link {...props} href={href} className={className} />
  ) : (
    <a {...props} href={href} className={className} />
  )
}
