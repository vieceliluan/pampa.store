import { brandAssets, fullLogoCrop, wordmarkCrop, type CropBox } from '../brand'

function CroppedImage({
  src,
  crop,
  alt,
  className,
  blend = false,
  decorative = false,
  eager = false,
}: {
  src: string
  crop: CropBox
  alt: string
  className?: string
  blend?: boolean
  decorative?: boolean
  eager?: boolean
}) {
  const widthPct = (crop.naturalWidth / crop.width) * 100
  const heightPct = (crop.naturalHeight / crop.height) * 100
  const leftPct = -(crop.x / crop.width) * 100
  const topPct = -(crop.y / crop.height) * 100

  return (
    <span
      className={`relative block overflow-hidden ${className ?? ''}`}
      style={{ aspectRatio: `${crop.width} / ${crop.height}` }}
    >
      <img
        src={src}
        alt={decorative ? '' : alt}
        aria-hidden={decorative || undefined}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute max-w-none ${blend ? 'mix-blend-screen' : ''}`}
        style={{ width: `${widthPct}%`, height: `${heightPct}%`, left: `${leftPct}%`, top: `${topPct}%` }}
      />
    </span>
  )
}

export function Wordmark({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <CroppedImage
      src={brandAssets.wordmark}
      crop={wordmarkCrop}
      alt="Pampa Store"
      className={className}
      blend
      decorative={decorative}
      eager
    />
  )
}

export function FullLogo({ className }: { className?: string }) {
  return (
    <CroppedImage
      src={brandAssets.fullLogo}
      crop={fullLogoCrop}
      alt="Pampa Store — logotipo completo"
      className={className}
    />
  )
}

export function CuiaSymbol({ className, decorative = true }: { className?: string; decorative?: boolean }) {
  return (
    <img
      src={brandAssets.symbol}
      alt={decorative ? '' : 'Símbolo Pampa Store'}
      aria-hidden={decorative || undefined}
      loading="lazy"
      decoding="async"
      className={`object-contain ${className ?? ''}`}
    />
  )
}
