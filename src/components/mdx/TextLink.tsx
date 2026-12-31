import Link from "next/link"
import type { ComponentProps } from "react"

const CLASS_NAME = "text-orange-700 underline underline-offset-2"

export default function TextLink({ href = "", ...props }: ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link {...props} href={href} className={CLASS_NAME} />
  ) : (
    <a {...props} href={href} className={CLASS_NAME} />
  )
}
