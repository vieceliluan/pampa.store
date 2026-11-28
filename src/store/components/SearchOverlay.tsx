import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, searchProducts } from '../data'
import { useStore } from '../StoreContext'
import { useOverlay } from '../useOverlay'
import { CloseIcon, SearchIcon } from './Icons'

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useStore()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useOverlay(searchOpen, closeSearch)

  useEffect(() => {
    if (searchOpen) setQuery('')
  }, [searchOpen])

  if (!searchOpen) return null

  const term = query.trim()
  const results = term ? searchProducts(term).slice(0, 6) : []

  const runSearch = () => {
    const value = query.trim()
    if (!value) return
    closeSearch()
    navigate(`/busca?q=${encodeURIComponent(value)}`)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    runSearch()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] bg-black/40 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Busca de produtos"
      onClick={closeSearch}
    >
      <div className="mx-auto mt-24 w-full max-w-2xl px-4" onClick={event => event.stopPropagation()}>
        <div className="bg-white">
          <form onSubmit={submit} className="flex items-center border-b border-gray-200 px-4">
            <SearchIcon className="h-5 w-5 text-pampa-green" />
            <input
              autoFocus
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="O que você procura?"
              className="flex-1 border-0 px-3 py-4 text-sm focus:ring-0"
              aria-label="Pesquisar produtos"
            />
            <button type="button" onClick={closeSearch} aria-label="Fechar busca" className="p-1 text-gray-500 transition-colors hover:text-pampa-green">
              <CloseIcon className="h-5 w-5" />
            </button>
          </form>

          {term && (
            <div className="max-h-[420px] overflow-y-auto">
              {results.length === 0 && (
                <p className="px-4 py-6 text-sm text-pampa-muted">Nenhum produto encontrado para “{query}”.</p>
              )}
              {results.map(product => (
                <Link
                  key={product.id}
                  to={`/produto/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-pampa-light"
                >
                  <img src={product.images[0]} alt="" className="h-14 w-11 object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-gray-800">{product.name}</p>
                    <p className="text-sm font-semibold text-pampa-green">{formatPrice(product.price)}</p>
                  </div>
                </Link>
              ))}
              {results.length > 0 && (
                <button
                  type="button"
                  onClick={runSearch}
                  className="block w-full px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-light"
                >
                  Ver todos os resultados
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
