import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useOverlay } from '../useOverlay'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'
import ProductImage from './ProductImage'

export default function ProductGallery({
  images,
  name,
  fit = 'cover',
}: {
  images: string[]
  name: string
  fit?: 'cover' | 'contain'
}) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchX = useRef<number | null>(null)
  const swipedRef = useRef(false)

  useOverlay(lightboxOpen, () => setLightboxOpen(false))

  useEffect(() => {
    if (!lightboxOpen || images.length <= 1) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActive(prev => (prev - 1 + images.length) % images.length)
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActive(prev => (prev + 1) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, images.length])

  const current = images[active] ?? images[0]

  const go = (direction: number) => {
    setActive(prev => (prev + direction + images.length) % images.length)
  }

  const handleTouchStart = (event: React.TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null
    swipedRef.current = false
  }

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? touchX.current
    const delta = endX - touchX.current
    if (Math.abs(delta) > 50) {
      swipedRef.current = true
      go(delta < 0 ? 1 : -1)
    }
    touchX.current = null
  }

  const openLightbox = () => {
    if (swipedRef.current) {
      swipedRef.current = false
      return
    }
    setLightboxOpen(true)
  }

  if (images.length === 0) return null

  return (
    <>
      <div className="flex flex-col-reverse gap-3 md:flex-row md:items-start">
        <div className="flex gap-3 md:flex-col">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Ver imagem ${index + 1} de ${name}`}
              aria-current={index === active}
              className={`product-media product-media-square h-20 w-20 shrink-0 border transition-colors ${index === active ? 'border-pampa-green' : 'border-gray-200 hover:border-gray-400'}`}
            >
              <ProductImage src={image} alt="" fit={fit} />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={openLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label={`Ampliar imagem de ${name}`}
          className="product-media product-media-square relative block flex-1 cursor-zoom-in touch-pan-y"
        >
          <ProductImage src={current} alt={name} fit={fit} />
          <span className="pointer-events-none absolute bottom-2 right-2 z-20 hidden bg-white/80 px-2 py-1 text-[10px] text-pampa-muted sm:block">
            Clique para ampliar
          </span>
        </button>
      </div>

      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ampliada de ${name}`}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              autoFocus
              onClick={() => setLightboxOpen(false)}
              aria-label="Fechar visualização"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-pampa-yellow"
            >
              <CloseIcon className="h-6 w-6" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    go(-1)
                  }}
                  aria-label="Imagem anterior"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-black/60 sm:left-6"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={event => {
                    event.stopPropagation()
                    go(1)
                  }}
                  aria-label="Próxima imagem"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/30 text-white transition-colors hover:bg-black/60 sm:right-6"
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              className="flex max-h-full max-w-5xl flex-col items-center gap-3 overflow-y-auto"
              onClick={event => event.stopPropagation()}
            >
              <img src={current} alt={name} className="max-h-[78vh] w-auto max-w-full object-contain" />
              <div className="flex items-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Ver imagem ${index + 1} de ${name}`}
                    aria-current={index === active}
                    className={`h-16 w-16 border-2 bg-black/30 ${index === active ? 'border-pampa-yellow' : 'border-white/20 hover:border-white/60'}`}
                  >
                    <ProductImage src={image} alt="" fit={fit} />
                  </button>
                ))}
                <span className="ml-2 text-xs text-white/60">
                  {active + 1} / {images.length}
                </span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
