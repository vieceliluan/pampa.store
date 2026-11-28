interface ProductImageProps {
  src: string
  alt: string
  fit?: 'cover' | 'contain'
  className?: string
  loading?: 'lazy' | 'eager'
}

export default function ProductImage({
  src,
  alt,
  fit = 'cover',
  className = '',
  loading = 'lazy',
}: ProductImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`h-full w-full ${className}`}
      style={{ width: '100%', height: '100%', objectFit: fit, objectPosition: 'center' }}
    />
  )
}
