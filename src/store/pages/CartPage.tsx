import { Link } from 'react-router-dom'
import { formatPrice, lineTotal, priceForProductId } from '../data'
import { useStore } from '../StoreContext'
import QuantitySelector from '../components/QuantitySelector'

export default function CartPage() {
  const { cart, updateQuantity, removeItem, cartSubtotal, pricesUpdated, dismissPriceUpdate } = useStore()

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-store px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Carrinho</h1>
        <p className="mt-3 text-sm text-pampa-muted">Seu carrinho está vazio.</p>
        <Link to="/" className="mt-6 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
          Continuar comprando
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Carrinho</h1>

      {pricesUpdated && (
        <div className="mt-5 flex items-start justify-between gap-3 border border-pampa-green/25 bg-pampa-light px-4 py-3 text-xs text-pampa-green">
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

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        <div className="border-t border-gray-200">
          {cart.map(item => {
            const unitPrice = priceForProductId(item.productId, item.price)
            return (
              <div key={item.key} className="flex gap-4 border-b border-gray-200 py-5">
                <img src={item.image} alt="" className="h-28 w-24 shrink-0 object-contain" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link to={`/produto/${item.slug}`} className="text-sm font-medium text-gray-800 transition-colors hover:text-pampa-green">
                    {item.name}
                  </Link>
                  {item.variant && <p className="text-xs text-pampa-muted">Acabamento: {item.variant}</p>}
                  <p className="mt-1 text-sm text-pampa-muted">Preço unitário: {formatPrice(unitPrice)}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <QuantitySelector value={item.quantity} onChange={value => updateQuantity(item.key, value)} />
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-pampa-green">{formatPrice(lineTotal(unitPrice, item.quantity))}</span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-pampa-muted underline-offset-2 transition-colors hover:text-pampa-red hover:underline"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          <div className="pt-5">
            <Link to="/" className="text-xs font-semibold uppercase tracking-wide text-pampa-green underline-offset-4 hover:underline">
              Continuar comprando
            </Link>
          </div>
        </div>

        <aside className="h-fit border border-gray-200 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Resumo</h2>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-pampa-muted">Subtotal</span>
            <span className="font-semibold text-gray-900">{formatPrice(cartSubtotal)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-pampa-muted">Frete</span>
            <span className="text-pampa-muted">Calculado na finalização</span>
          </div>
          <div className="mt-4 border-t border-gray-200 pt-4 flex items-center justify-between">
            <span className="text-sm text-gray-900">Total</span>
            <span className="text-lg font-semibold text-pampa-green">{formatPrice(cartSubtotal)}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block w-full bg-pampa-green px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]"
          >
            Finalizar compra
          </Link>
          <p className="mt-3 text-[11px] leading-relaxed text-pampa-muted">
            Ambiente demonstrativo. Nenhum pagamento será processado.
          </p>
        </aside>
      </div>
    </div>
  )
}
