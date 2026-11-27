import Link from "next/link"

const BUTTON_CLASS_NAME =
  "inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition"

export default function LinkButton({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const isExternalHttp =
    href.startsWith("http://") || href.startsWith("https://")
  const isProtocolLink =
    isExternalHttp || href.startsWith("tel:") || href.startsWith("mailto:")

  return (
    <div className="mt-6">
      {isProtocolLink ? (
        <a
          href={href}
          className={BUTTON_CLASS_NAME}
          {...(isExternalHttp
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      ) : (
        <Link href={href} className={BUTTON_CLASS_NAME}>
          {children}
        </Link>
      )}
    </div>
  )
}
