import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { getCategory, productsForCategory, type Product } from '../data'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductGrid from '../components/ProductGrid'
import { CloseIcon, FilterIcon } from '../components/Icons'
import NotFound from './NotFound'
import { useOverlay } from '../useOverlay'

const SPECIAL_TITLES: Record<string, string> = {
  lancamentos: 'Lançamentos',
  ofertas: 'Ofertas',
  'mais-vendidos': 'Mais vendidos',
}

type SortOption = 'relevance' | 'best' | 'launch' | 'price-asc' | 'price-desc' | 'name'

const SORT_LABELS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'best', label: 'Mais vendidos' },
  { value: 'launch', label: 'Lançamentos' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'name', label: 'Ordem alfabética' },
]

function sortProducts(items: Product[], sort: SortOption): Product[] {
  const list = [...items]
  switch (sort) {
    case 'best':
      return list.sort((a, b) => Number(b.isBestSeller ?? false) - Number(a.isBestSeller ?? false))
    case 'launch':
      return list.sort((a, b) => Number(b.isLaunch ?? false) - Number(a.isLaunch ?? false))
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    default:
      return list
  }
}

export default function Catalog() {
  const { slug = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = getCategory(slug)
  const title = category?.name ?? SPECIAL_TITLES[slug] ?? 'Produtos'
  const base = useMemo(() => productsForCategory(slug), [slug])

  const sub = searchParams.get('sub') ?? 'todas'
  const [sort, setSort] = useState<SortOption>('relevance')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [materials, setMaterials] = useState<string[]>([])
  const [brands, setBrands] = useState<string[]>([])
  const [onlyStock, setOnlyStock] = useState(false)
  const [visible, setVisible] = useState(8)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useOverlay(filtersOpen, () => setFiltersOpen(false))

  useEffect(() => {
    setMinPrice('')
    setMaxPrice('')
    setMaterials([])
    setBrands([])
    setOnlyStock(false)
    setSort('relevance')
    setVisible(8)
  }, [slug])

  useEffect(() => {
    setVisible(8)
  }, [sub, minPrice, maxPrice, materials, brands, onlyStock, sort])

  const materialOptions = useMemo(() => Array.from(new Set(base.map(product => product.material))), [base])
  const brandOptions = useMemo(() => Array.from(new Set(base.map(product => product.brand))), [base])

  const setSub = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'todas') next.delete('sub')
    else next.set('sub', value)
    setSearchParams(next, { replace: true })
  }

  const toggleMaterial = (value: string) => {
    setMaterials(prev => (prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]))
  }

  const toggleBrand = (value: string) => {
    setBrands(prev => (prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]))
  }

  const resetFilters = () => {
    setSub('todas')
    setMinPrice('')
    setMaxPrice('')
    setMaterials([])
    setBrands([])
    setOnlyStock(false)
    setVisible(8)
  }

  const filtered = useMemo(() => {
    let items = base
    if (sub !== 'todas') items = items.filter(product => product.subcategory === sub)
    if (minPrice !== '') items = items.filter(product => product.price >= Number(minPrice))
    if (maxPrice !== '') items = items.filter(product => product.price <= Number(maxPrice))
    if (materials.length > 0) items = items.filter(product => materials.includes(product.material))
    if (brands.length > 0) items = items.filter(product => brands.includes(product.brand))
    if (onlyStock) items = items.filter(product => product.inStock)
    return items
  }, [base, sub, minPrice, maxPrice, materials, brands, onlyStock])

  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort])
  const shown = sorted.slice(0, visible)

  if (!category && !SPECIAL_TITLES[slug]) {
    return <NotFound />
  }

  const filtersContent = (
    <div className="space-y-7">
      {category && category.subcategories.length > 1 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900">Subcategoria</h3>
          <ul className="mt-3 space-y-2">
            {category.subcategories.map(item => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => setSub(item.slug)}
                  className={`text-left text-sm transition-colors ${sub === item.slug ? 'font-medium text-pampa-green' : 'text-gray-600 hover:text-pampa-green'}`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900">Faixa de preço</h3>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Mín."
            value={minPrice}
            onChange={event => setMinPrice(event.target.value)}
            className="w-full border border-gray-300 px-2 py-2 text-sm"
            aria-label="Preço mínimo"
          />
          <span className="text-pampa-muted">—</span>
          <input
            type="number"
            min="0"
            placeholder="Máx."
            value={maxPrice}
            onChange={event => setMaxPrice(event.target.value)}
            className="w-full border border-gray-300 px-2 py-2 text-sm"
            aria-label="Preço máximo"
          />
        </div>
      </div>

      {materialOptions.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900">Material</h3>
          <ul className="mt-3 space-y-2">
            {materialOptions.map(material => (
              <li key={material}>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" checked={materials.includes(material)} onChange={() => toggleMaterial(material)} className="accent-pampa-green" />
                  {material}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {brandOptions.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900">Marca</h3>
          <ul className="mt-3 space-y-2">
            {brandOptions.map(brand => (
              <li key={brand}>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} className="accent-pampa-green" />
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900">Disponibilidade</h3>
        <label className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" checked={onlyStock} onChange={event => setOnlyStock(event.target.checked)} className="accent-pampa-green" />
          Somente em estoque
        </label>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full border border-pampa-green px-4 py-2 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
      >
        Limpar filtros
      </button>
    </div>
  )

  return (
    <div className="mx-auto max-w-store px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold uppercase tracking-wide text-gray-900">{title}</h1>
          <p className="mt-2 text-sm text-pampa-muted">{sorted.length} produto(s) encontrado(s)</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-pampa-green hover:text-pampa-green lg:hidden"
          >
            <FilterIcon className="h-4 w-4" /> Filtros
          </button>
          <label className="flex items-center gap-2 text-xs text-pampa-muted">
            Ordenar por
            <select
              value={sort}
              onChange={event => setSort(event.target.value as SortOption)}
              className="border border-gray-300 px-3 py-2 text-sm text-gray-800"
            >
              {SORT_LABELS.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 flex gap-10">
        <aside className="hidden w-60 shrink-0 lg:block">{filtersContent}</aside>
        <div className="min-w-0 flex-1">
          <ProductGrid products={shown} />
          {visible < sorted.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisible(prev => prev + 8)}
                className="border border-pampa-green px-8 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
              >
                Carregar mais
              </button>
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[70] flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setFiltersOpen(false)} />
          <div className="relative flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-white p-5 animate-slide-in-left">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Filtros</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Fechar filtros" className="p-1 text-gray-500 hover:text-pampa-green">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {filtersContent}
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="mt-6 w-full bg-pampa-green px-4 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]"
            >
              Ver resultados
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
