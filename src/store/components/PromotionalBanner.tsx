import { Link } from 'react-router-dom'
import type { PromoBannerData } from '../data'

function BannerContent({ banner, large = false }: { banner: PromoBannerData; large?: boolean }) {
  const isGreen = banner.tone === 'green'

  if (banner.image) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={banner.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-100"
        />
        <div className="absolute inset-0 z-10 flex items-center">
          <div
            className={`${
              large
                ? 'w-[36%] pl-3 sm:pl-8 lg:w-[34%] lg:pl-12'
                : isGreen
                  ? 'w-[26%] pl-2.5 pr-1 sm:pl-5 sm:pr-2 md:w-[25%] md:pl-2 md:pr-1 lg:pl-4 lg:pr-2'
                  : 'w-[33%] pl-3 pr-1 sm:pl-5 sm:pr-2 md:pl-2.5 md:pr-1 lg:pl-4 lg:pr-2'
            } ${isGreen ? 'text-white' : 'text-[#123B25]'}`}
          >
            <h3
              className={
                large
                  ? 'text-[14px] font-semibold uppercase leading-tight tracking-wide sm:text-[22px] lg:text-3xl'
                  : 'text-[12px] font-semibold uppercase leading-tight tracking-wide sm:text-[16px] md:text-[11px] lg:text-[14px] xl:text-[18px]'
              }
            >
              {banner.title}
            </h3>
            <p
              className={`${
                large
                  ? 'mt-1.5 text-[9px] leading-snug sm:mt-2 sm:text-xs lg:text-sm'
                  : 'mt-1.5 text-[9px] leading-snug sm:mt-2 sm:text-[11px] md:mt-1.5 md:text-[9px] lg:text-[11px] xl:text-xs'
              } ${isGreen ? 'text-white' : 'text-[#123B25]'}`}
            >
              {banner.subtitle}
            </p>
            <Link
              to={banner.href}
              className={`inline-block border font-semibold uppercase tracking-wide transition-colors ${
                large
                  ? 'mt-2 px-3 py-1.5 text-[8px] sm:mt-4 sm:px-5 sm:py-2.5 sm:text-[10px] lg:text-xs'
                  : 'mt-3 px-3 py-1.5 text-[9px] sm:mt-4 sm:px-4 sm:py-2 sm:text-[10px] md:mt-3 md:px-3 md:py-1.5 md:text-[9px] lg:text-[10px]'
              } ${
                isGreen
                  ? 'border-white text-white hover:bg-white hover:text-[#123B25]'
                  : 'border-[#123B25] text-[#123B25] hover:bg-[#123B25] hover:text-white'
              }`}
            >
              {banner.cta}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`flex h-full flex-col justify-center ${large ? 'px-8 py-16 sm:px-14' : 'px-8 py-12'} ${
        isGreen ? 'bg-pampa-green text-white' : 'bg-pampa-light text-gray-900'
      }`}
    >
      <h3 className={`font-semibold uppercase tracking-wide ${large ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
        {banner.title}
      </h3>
      <p className={`mt-2 text-sm ${isGreen ? 'text-white/80' : 'text-pampa-muted'}`}>{banner.subtitle}</p>
      <Link
        to={banner.href}
        className={`mt-6 inline-block w-fit border px-6 py-2.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
          isGreen
            ? 'border-white text-white hover:bg-white hover:text-pampa-green'
            : 'border-pampa-green text-pampa-green hover:bg-pampa-green hover:text-white'
        }`}
      >
        {banner.cta}
      </Link>
    </div>
  )
}

export default function PromotionalBanner({ banners }: { banners: PromoBannerData[] }) {
  if (banners.length === 1) {
    return (
      <section className="w-full">
        <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
          <div className={banners[0].image ? 'aspect-[3/1] w-full' : 'min-h-[220px] sm:min-h-[280px]'}>
            <BannerContent banner={banners[0]} large />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {banners.map(banner => (
          <div key={banner.title} className="aspect-[3/2]">
            <BannerContent banner={banner} />
          </div>
        ))}
      </div>
    </section>
  )
}
