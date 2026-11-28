import { Link } from 'react-router-dom'
import type { Product } from '../data'
import ProductGrid from './ProductGrid'

export default function ProductCarousel({
  eyebrow,
  title,
  description,
  products,
  viewAllHref,
  viewAllLabel = 'Ver todos',
  centered = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  products: Product[]
  viewAllHref?: string
  viewAllLabel?: string
  centered?: boolean
}) {
  return (
    <section className="mx-auto max-w-store px-4 py-12 sm:px-6 lg:py-16">
      <div className={centered ? 'text-center' : 'flex flex-wrap items-end justify-between gap-4'}>
        <div className={centered ? 'mx-auto max-w-2xl' : ''}>
          {eyebrow && <p className="text-[11px] font-semibold uppercase tracking-brand text-pampa-red">{eyebrow}</p>}
          <h2 className="mt-1 text-2xl font-semibold uppercase tracking-wide text-gray-900 sm:text-[26px]">{title}</h2>
          {description && <p className="mt-2 text-sm text-pampa-muted">{description}</p>}
        </div>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className={`text-xs font-semibold uppercase tracking-wide text-pampa-green underline-offset-4 transition-colors hover:underline ${centered ? 'mt-4 inline-block' : ''}`}
          >
            {viewAllLabel}
          </Link>
        )}
      </div>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </section>
  )
}
