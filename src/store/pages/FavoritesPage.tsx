import { Link } from 'react-router-dom'
import { products } from '../data'
import { useStore } from '../StoreContext'
import ProductGrid from '../components/ProductGrid'

export default function FavoritesPage() {
  const { favorites } = useStore()
  const list = products.filter(product => favorites.includes(product.id))

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Favoritos</h1>
      <p className="mt-2 text-sm text-pampa-muted">{list.length} produto(s) salvo(s).</p>

      <div className="mt-8">
        {list.length === 0 ? (
          <div className="border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm text-pampa-muted">Você ainda não adicionou produtos aos favoritos.</p>
            <Link to="/" className="mt-6 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
              Explorar a loja
            </Link>
          </div>
        ) : (
          <ProductGrid products={list} />
        )}
      </div>
    </div>
  )
}
