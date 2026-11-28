import { useSearchParams } from 'react-router-dom'
import { searchProducts } from '../data'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductGrid from '../components/ProductGrid'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()

  const results = query ? searchProducts(query) : []

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: 'Busca' }]} />
      <h1 className="mt-4 text-2xl font-semibold uppercase tracking-wide text-gray-900">
        {query ? `Resultados para “${query}”` : 'Busca'}
      </h1>
      <p className="mt-2 text-sm text-pampa-muted">{results.length} produto(s) encontrado(s).</p>
      <div className="mt-8">
        <ProductGrid products={results} />
      </div>
    </div>
  )
}
