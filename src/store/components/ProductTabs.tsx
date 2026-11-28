import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product, Subcategory } from '../data'
import ProductGrid from './ProductGrid'

export default function ProductTabs({
  title,
  tabs,
  products,
  viewAllHref,
}: {
  title: string
  tabs: Subcategory[]
  products: Product[]
  viewAllHref: string
}) {
  const [active, setActive] = useState(tabs[0]?.slug ?? 'todas')
  const filtered = active === 'todas' ? products : products.filter(product => product.subcategory === active)

  return (
    <section className="mx-auto max-w-store px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-center">
        <h2 className="text-2xl font-semibold uppercase tracking-wide text-gray-900 sm:text-[26px]">{title}</h2>
      </div>

      <div className="no-scrollbar mt-6 flex items-center justify-center gap-5 overflow-x-auto border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => setActive(tab.slug)}
            className={`relative whitespace-nowrap pb-3 text-xs font-medium uppercase tracking-wide transition-colors ${
              active === tab.slug ? 'text-pampa-green' : 'text-pampa-muted hover:text-gray-800'
            }`}
          >
            {tab.name}
            <span
              className={`absolute inset-x-0 -bottom-px h-0.5 transition-colors ${active === tab.slug ? 'bg-pampa-green' : 'bg-transparent'}`}
            />
          </button>
        ))}
      </div>

      <div className="mt-8">
        <ProductGrid products={filtered} />
      </div>

      <div className="mt-10 text-center">
        <Link
          to={viewAllHref}
          className="inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
        >
          Ver todos os produtos
        </Link>
      </div>
    </section>
  )
}
