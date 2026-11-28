import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findProductById, lineTotal, priceForProductId, roundMoney, type Product } from './data'

export interface CartItem {
  key: string
  productId: string
  name: string
  slug: string
  image: string
  price: number
  variant?: string
  quantity: number
}

interface StoreContextValue {
  cart: CartItem[]
  addToCart: (product: Product, quantity: number, variant?: string) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  cartSubtotal: number
  pricesUpdated: boolean
  dismissPriceUpdate: () => void
  favorites: string[]
  toggleFavorite: (productId: string) => void
  isFavorite: (productId: string) => boolean
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  searchOpen: boolean
  openSearch: () => void
  closeSearch: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const CART_KEY = 'pampa_cart'
const FAVORITES_KEY = 'pampa_favorites'

function loadCart(): { items: CartItem[]; updated: boolean } {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return { items: [], updated: false }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return { items: [], updated: false }

    let updated = false
    const items = (parsed as CartItem[]).map(item => {
      const product = findProductById(item.productId)
      if (!product) return item
      if (item.price !== product.price) updated = true
      return {
        ...item,
        name: product.name,
        slug: product.slug,
        image: product.images[0],
        price: product.price,
      }
    })
    return { items, updated }
  } catch {
    return { items: [], updated: false }
  }
}

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as string[]) : []
  } catch {
    return []
  }
}

function saveStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initialCart] = useState(loadCart)
  const [cart, setCart] = useState<CartItem[]>(initialCart.items)
  const [pricesUpdated, setPricesUpdated] = useState(initialCart.updated)
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites())
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    saveStorage(CART_KEY, cart)
  }, [cart])

  useEffect(() => {
    saveStorage(FAVORITES_KEY, favorites)
  }, [favorites])

  const addToCart = (product: Product, quantity: number, variant?: string) => {
    const key = `${product.id}${variant ? `::${variant}` : ''}`
    setCart(prev => {
      const existing = prev.find(item => item.key === key)
      if (existing) {
        return prev.map(item =>
          item.key === key
            ? {
                ...item,
                name: product.name,
                slug: product.slug,
                image: product.images[0],
                price: product.price,
                quantity: item.quantity + quantity,
              }
            : item,
        )
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          slug: product.slug,
          image: product.images[0],
          price: product.price,
          variant,
          quantity,
        },
      ]
    })
    setCartOpen(true)
  }

  const removeItem = (key: string) => setCart(prev => prev.filter(item => item.key !== key))

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.key !== key))
      return
    }
    setCart(prev => prev.map(item => (item.key === key ? { ...item, quantity } : item)))
  }

  const clearCart = () => setCart([])

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => (prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]))
  }

  const isFavorite = (productId: string) => favorites.includes(productId)

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const cartSubtotal = useMemo(
    () =>
      roundMoney(
        cart.reduce(
          (sum, item) => sum + lineTotal(priceForProductId(item.productId, item.price), item.quantity),
          0,
        ),
      ),
    [cart],
  )

  const value: StoreContextValue = {
    cart,
    addToCart,
    removeItem,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    pricesUpdated,
    dismissPriceUpdate: () => setPricesUpdated(false),
    favorites,
    toggleFavorite,
    isFavorite,
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    searchOpen,
    openSearch: () => setSearchOpen(true),
    closeSearch: () => setSearchOpen(false),
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore deve ser usado dentro de StoreProvider')
  return context
}
