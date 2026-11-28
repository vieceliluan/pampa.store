import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FREE_SHIPPING_THRESHOLD, formatPrice, searchProducts } from '../data'
import { useStore } from '../StoreContext'
import { useOverlay } from '../useOverlay'
import Logo from './Logo'
import Navigation from './Navigation'
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons'

const MARQUEE_MESSAGE = `FRETE GRÁTIS EM COMPRAS ACIMA DE ${formatPrice(FREE_SHIPPING_THRESHOLD)}`

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 16 }).map((_, index) => (
        <span key={index} className="flex items-center">
          <span className="mx-6 whitespace-nowrap">{MARQUEE_MESSAGE}</span>
          <span aria-hidden="true" className="mx-6 text-white/50">•</span>
        </span>
      ))}
    </div>
  )
}

export default function Header() {
  const { openCart, openSearch, cartCount, favorites } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const navigate = useNavigate()

  useOverlay(menuOpen, () => setMenuOpen(false))

  const suggestions = useMemo(() => {
    const term = query.trim()
    if (!term) return []
    return searchProducts(term).slice(0, 5)
  }, [query])

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault()
    const term = query.trim()
    if (!term) return
    setShowSuggestions(false)
    navigate(`/busca?q=${encodeURIComponent(term)}`)
  }

  const goToProduct = (slug: string) => {
    setQuery('')
    setShowSuggestions(false)
    navigate(`/produto/${slug}`)
  }

  const iconButton = 'flex h-9 w-9 items-center justify-center text-white transition-colors duration-300 hover:bg-[#236331] sm:h-10 sm:w-10'

  return (
    <>
      <div className="sr-only">{MARQUEE_MESSAGE}</div>
      <div className="overflow-hidden bg-black text-white" aria-hidden="true">
        <div className="marquee-static h-7 text-center text-[11px] font-semibold uppercase leading-7 tracking-[0.15em] sm:h-8 sm:leading-8">
          {MARQUEE_MESSAGE}
        </div>
        <div className="marquee-track h-7 items-center text-[11px] font-semibold uppercase tracking-[0.15em] sm:h-8">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>

      <div className="sticky top-0 z-40 border-b border-white/10 bg-pampa-green text-white">
        <div className="mx-auto flex h-[72px] max-w-store items-center justify-between gap-3 px-4 sm:px-6 lg:h-[88px]">
          <div className="flex flex-1 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              className={`${iconButton} lg:hidden`}
            >
              <MenuIcon className="h-6 w-6" />
            </button>

            <div className="relative hidden w-56 lg:block xl:w-72">
              <form onSubmit={submitSearch} className="relative">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
                <input
                  value={query}
                  onChange={event => {
                    setQuery(event.target.value)
                    setShowSuggestions(true)
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setShowSuggestions(false)}
                  placeholder="Pesquisar produtos"
                  aria-label="Pesquisar produtos"
                  className="w-full bg-[#165324] py-2.5 pl-9 pr-3 text-xs text-white placeholder:text-white/70 outline-none transition-colors duration-300 hover:bg-[#1b5f2b] focus:bg-[#1b5f2b]"
                />
              </form>
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 top-full z-50 mt-1 w-full border border-gray-100 bg-white shadow-sm" onMouseDown={event => event.preventDefault()}>
                  {suggestions.map(product => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => goToProduct(product.slug)}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-pampa-light"
                    >
                      <img src={product.images[0]} alt="" className="h-10 w-8 object-contain" />
                      <span className="min-w-0 flex-1 truncate text-xs text-gray-800">{product.name}</span>
                      <span className="text-xs font-semibold text-pampa-green">{formatPrice(product.price)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={openSearch}
              aria-label="Pesquisar"
              className={`${iconButton} lg:hidden`}
            >
              <SearchIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex justify-center">
            <Logo centered />
          </div>

          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
            <Link
              to="/conta"
              aria-label="Minha conta"
              className="hidden h-9 w-9 items-center justify-center text-white transition-colors duration-300 hover:bg-[#236331] sm:flex sm:h-10 sm:w-10"
            >
              <UserIcon className="h-5 w-5" />
            </Link>
            <Link to="/favoritos" aria-label="Favoritos" className={`${iconButton} relative`}>
              <HeartIcon className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-pampa-red px-1 text-[10px] font-semibold text-white">
                  {favorites.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Carrinho com ${cartCount} item(ns)`}
              className={`${iconButton} relative`}
            >
              <BagIcon className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-white px-1 text-[10px] font-semibold text-pampa-green">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="hidden border-t border-white/10 lg:block">
          <Navigation />
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] flex" role="dialog" aria-modal="true" aria-label="Menu de navegação">
          <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setMenuOpen(false)} />
          <div className="relative flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-white animate-slide-in-left">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <Logo />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu" className="p-1 text-gray-600 transition-colors hover:text-pampa-green">
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 px-5 py-3">
              <Navigation mobile onNavigate={() => setMenuOpen(false)} />
            </div>
            <div className="border-t border-gray-100 px-5 py-4">
              <Link to="/conta" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm text-gray-800 transition-colors hover:text-pampa-green">
                <UserIcon className="h-5 w-5" /> Minha conta
              </Link>
              <Link to="/favoritos" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm text-gray-800 transition-colors hover:text-pampa-green">
                <HeartIcon className="h-5 w-5" /> Favoritos
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
