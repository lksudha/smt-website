import Image, { type StaticImageData } from "next/image"

type PhotoProps = {
  src: StaticImageData
  alt: string
  className?: string
}

export default function Photo({ src, alt, className = "max-w-2xl" }: PhotoProps) {
  return (
    <div className="px-6 pb-16">
      <Image
        src={src}
        alt={alt}
        sizes="(max-width: 720px) 100vw, 672px"
        className={`mx-auto h-auto w-full rounded-lg ${className}`}
      />
    </div>
  )
}
