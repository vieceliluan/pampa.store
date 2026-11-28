import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'

export default function HeroBanner({ autoplay = true, intervalMs = 6500 }: { autoplay?: boolean; intervalMs?: number }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchX = useRef<number | null>(null)
  const total = heroSlides.length

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!autoplay || paused || reducedMotion) return
    const timer = setInterval(() => setIndex(prev => (prev + 1) % total), intervalMs)
    return () => clearInterval(timer)
  }, [autoplay, paused, reducedMotion, intervalMs, total])

  const go = (dir: number) => setIndex(prev => (prev + dir + total) % total)

  const handleTouchStart = (event: React.TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? touchX.current
    const delta = endX - touchX.current
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1)
    touchX.current = null
  }

  return (
    <section
      className="relative w-full overflow-hidden"
      aria-roledescription="carrossel"
      aria-label="Destaques Pampa Store"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-[3/2] w-full sm:aspect-[11/5] lg:aspect-[8/3]">
        {heroSlides.map((slide, slideIndex) => {
          const isDark = slide.theme === 'dark'
          const isActive = slideIndex === index
          const Heading = isActive ? 'h1' : 'h2'
          return (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt=""
                loading={slideIndex === 0 ? 'eager' : 'lazy'}
                className="absolute inset-0 h-full w-full object-cover opacity-100"
                style={{ objectPosition: slide.imagePosition ?? 'center' }}
              />
              <div
                className={`absolute inset-0 z-10 mx-auto flex max-w-store px-4 sm:px-8 lg:px-12 ${
                  isDark ? 'items-end pb-5 sm:items-center sm:pb-0' : 'items-center pt-7 sm:pt-0'
                } ${slide.align === 'right' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`w-[46%] max-w-xl lg:w-[38%] ${slide.align === 'right' ? 'text-right' : 'text-left'} ${
                    isDark ? 'text-white' : 'text-[#123B25]'
                  }`}
                >
                  <p className="text-[9px] font-semibold uppercase tracking-brand sm:text-[11px]">{slide.eyebrow}</p>
                  <Heading className="mt-1.5 text-[22px] font-bold leading-[1.08] sm:mt-2 sm:text-[32px] lg:text-[42px]">
                    {slide.title}
                  </Heading>
                  <p className="mt-2 text-[11px] font-medium leading-snug sm:mt-3 sm:text-sm lg:text-base">{slide.subtitle}</p>
                  <Link
                    to={slide.href}
                    tabIndex={isActive ? undefined : -1}
                    className={`mt-3 inline-block px-4 py-2 text-[9px] font-semibold uppercase tracking-wide transition-colors sm:mt-5 sm:px-6 sm:py-3 sm:text-xs ${
                      isDark
                        ? 'bg-white text-[#123B25] hover:bg-[#f0efe9]'
                        : 'bg-pampa-green text-white hover:bg-[#0a5a1b]'
                    }`}
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          )
        })}

        <div className="absolute left-1/2 top-3 z-20 flex -translate-x-1/2 gap-1 sm:left-auto sm:right-5 sm:top-5 sm:translate-x-0">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Slide anterior"
            className="flex h-10 w-10 items-center justify-center bg-white text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Próximo slide"
            className="flex h-10 w-10 items-center justify-center bg-white text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {heroSlides.map((slide, dotIndex) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setIndex(dotIndex)}
              aria-label={`Ir para o slide ${dotIndex + 1}`}
              aria-current={dotIndex === index}
              className={`h-1.5 transition-all ${
                dotIndex === index
                  ? `w-6 ${slide.theme === 'dark' ? 'bg-white' : 'bg-pampa-green'}`
                  : `w-2.5 ${slide.theme === 'dark' ? 'bg-white' : 'bg-[#123B25]'}`
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
