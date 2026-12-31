"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  // A ceremony page still belongs to "Vedic Functions".
  const current =
    pathname === href ? "page" : pathname.startsWith(`${href}/`) ? true : undefined

  return (
    <Link
      href={href}
      aria-current={current}
      className="aria-[current]:text-orange-700 aria-[current]:underline underline-offset-4"
    >
      {label}
    </Link>
  )
}
