import Image, { type StaticImageData } from "next/image"

type PhotoProps = {
  src: StaticImageData
  alt: string
  /** Shown under the picture, for example "Illustration". */
  caption?: string
  /** Widest the photo is shown, in pixels. */
  maxWidth?: number
}

export default function Photo({ src, alt, caption, maxWidth = 672 }: PhotoProps) {
  return (
    <figure className="px-6 pb-10 sm:pb-14">
      <Image
        src={src}
        alt={alt}
        // The wrapper's px-6 takes 48px off the screen width.
        sizes={`(max-width: ${maxWidth + 48}px) calc(100vw - 48px), ${maxWidth}px`}
        loading="eager"
        className="mx-auto h-auto w-full rounded-lg"
        style={{ maxWidth }}
      />
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-600">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
