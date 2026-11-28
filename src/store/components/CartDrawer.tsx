import { Link } from 'react-router-dom'
import { formatPrice, priceForProductId } from '../data'
import { useStore } from '../StoreContext'
import { useOverlay } from '../useOverlay'
import { CloseIcon, MinusIcon, PlusIcon } from './Icons'

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, updateQuantity, removeItem, cartSubtotal, pricesUpdated, dismissPriceUpdate } = useStore()

  useOverlay(cartOpen, closeCart)

  if (!cartOpen) return null

  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={closeCart} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Carrinho</h2>
          <button type="button" onClick={closeCart} aria-label="Fechar carrinho" className="p-1 text-gray-500 transition-colors hover:text-pampa-green">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-sm text-pampa-muted">Seu carrinho está vazio.</p>
            <button
              type="button"
              onClick={closeCart}
              className="border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white"
            >
              Continuar comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {pricesUpdated && (
                <div className="mb-4 flex items-start justify-between gap-3 border border-pampa-green/25 bg-pampa-light px-3 py-2.5 text-xs text-pampa-green">
                  <p>Os preços dos itens do seu carrinho foram atualizados para os valores atuais.</p>
                  <button
                    type="button"
                    onClick={dismissPriceUpdate}
                    className="shrink-0 font-semibold uppercase tracking-wide underline-offset-2 hover:underline"
                  >
                    Entendi
                  </button>
                </div>
              )}
              <ul className="space-y-4">
                {cart.map(item => (
                  <li key={item.key} className="flex gap-3 border-b border-gray-100 pb-4">
                    <img src={item.image} alt="" className="h-24 w-20 shrink-0 object-contain" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link
                        to={`/produto/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-gray-800 transition-colors hover:text-pampa-green"
                      >
                        {item.name}
                      </Link>
                      {item.variant && <p className="text-xs text-pampa-muted">{item.variant}</p>}
                      <p className="mt-1 text-sm font-semibold text-pampa-green">
                        {formatPrice(priceForProductId(item.productId, item.price))}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-gray-300">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label="Diminuir quantidade"
                            className="flex h-8 w-8 items-center justify-center text-pampa-green transition-colors hover:bg-pampa-light disabled:opacity-40"
                          >
                            <MinusIcon className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-8 w-8 items-center justify-center text-pampa-green transition-colors hover:bg-pampa-light"
                          >
                            <PlusIcon className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-xs text-pampa-muted underline-offset-2 transition-colors hover:text-pampa-red hover:underline"
                        >
                          Remover
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-gray-100 px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-pampa-muted">Subtotal</span>
                <span className="text-lg font-semibold text-pampa-green">{formatPrice(cartSubtotal)}</span>
              </div>
              <p className="mt-1 text-[11px] text-pampa-muted">Frete e impostos calculados na finalização.</p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-4 w-full border border-pampa-green px-4 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-light"
              >
                Continuar comprando
              </button>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="mt-2 block w-full bg-pampa-green px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]"
              >
                Finalizar compra
              </Link>
              <Link
                to="/carrinho"
                onClick={closeCart}
                className="mt-3 block text-center text-xs font-medium text-pampa-muted underline-offset-4 transition-colors hover:text-pampa-green hover:underline"
              >
                Ver carrinho completo
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
