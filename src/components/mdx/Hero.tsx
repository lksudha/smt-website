type HeroProps = {
  title: string
  subtitle?: string
  description: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="py-24 text-center">
      <div className="max-w-3xl mx-auto px-6">

        {subtitle && (
          <p className="text-sm text-orange-600 mb-3 font-medium">
            {subtitle}
          </p>
        )}

        <h1 className="text-5xl font-bold leading-tight mb-6">
          {title}
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          {description}
        </p>

        <div className="flex justify-center gap-4">
          {primaryCta && (
            <a
              href={primaryCta.href}
              className="bg-orange-600 text-white px-6 py-3 rounded-md font-medium hover:bg-orange-700"
            >
              {primaryCta.label}
            </a>
          )}

          {secondaryCta && (
            <a
              href={secondaryCta.href}
              className="border border-gray-300 px-6 py-3 rounded-md font-medium hover:bg-gray-50"
            >
              {secondaryCta.label}
            </a>
          )}
        </div>

      </div>
    </section>
  )
}