import Link from "next/link"

export default function LinkButton({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-6">

      <Link
        href={href}
        className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition"
      >
        {children}
      </Link>

    </div>
  )
}