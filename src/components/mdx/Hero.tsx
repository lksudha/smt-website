import Link from "next/link"

type Cta = {
  label: string
  href: string
}

type HeroProps = {
  title: string
  subtitle?: string
  description: string
  primaryCta?: Cta
  secondaryCta?: Cta
}

function HeroCtaLink({
  cta,
  className,
}: {
  cta: Cta
  className: string
}) {
  const { href, label } = cta

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    )
  }

  const isExternalHttp =
    href.startsWith("http://") || href.startsWith("https://")

  return (
    <a
      href={href}
      className={className}
      {...(isExternalHttp
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {label}
    </a>
  )
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="py-12 text-center sm:py-20">
      <div className="max-w-3xl mx-auto px-6">

        {subtitle && (
          <p className="text-sm text-orange-700 mb-3 font-medium">
            {subtitle}
          </p>
        )}

        <h1 className="text-[clamp(1.625rem,7.5vw,1.875rem)] sm:text-5xl font-bold leading-tight mb-6 break-words">
          {title}
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          {description}
        </p>

        {(primaryCta || secondaryCta) && (
        <div className="flex flex-wrap justify-center gap-4">
          {primaryCta && (
            <HeroCtaLink
              cta={primaryCta}
              className="bg-orange-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-800 transition"
            />
          )}

          {secondaryCta && (
            <HeroCtaLink
              cta={secondaryCta}
              className="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition"
            />
          )}
        </div>
        )}

      </div>
    </section>
  )
}
