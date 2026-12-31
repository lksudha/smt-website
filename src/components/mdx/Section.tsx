type SectionProps = {
  id?: string
  title: string
  children: React.ReactNode
  light?: boolean
}

export default function Section({ id, title, children, light }: SectionProps) {
  return (
    <section id={id} className={`${light ? "bg-gray-50" : ""} py-10 sm:py-14`}>
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 break-words">
          {title}
        </h2>

        <div className="text-gray-700 leading-relaxed space-y-4
                        [&_ul]:list-disc
                        [&_ul]:pl-6
                        [&_ul]:space-y-2
                        [&_li]:leading-relaxed">

          {children}

        </div>

      </div>
    </section>
  )
}