import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, lineTotal, priceForProductId } from '../data'
import { useStore } from '../StoreContext'
import { CheckIcon } from '../components/Icons'

const steps = ['Identificação', 'Entrega', 'Pagamento', 'Revisão']

const shippingLabels: Record<string, string> = {
  delivery: 'Entrega — prazo e frete a definir',
  pickup: 'Retirada na loja — a confirmar',
}

const paymentLabels: Record<string, string> = {
  pix: 'Pix',
  card: 'Cartão de crédito',
  boleto: 'Boleto',
}

export default function CheckoutPage() {
  const { cart, cartSubtotal, pricesUpdated, dismissPriceUpdate } = useStore()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    cep: '',
    address: '',
    number: '',
    complement: '',
    city: '',
    state: '',
    shipping: 'delivery',
    payment: 'pix',
  })

  const set = (key: keyof typeof form, value: string) => setForm(prev => ({ ...prev, [key]: value }))

  if (done) {
    return (
      <div className="mx-auto max-w-store px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-xl border border-gray-200 p-10 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center border border-pampa-green text-pampa-green">
            <CheckIcon className="h-7 w-7" />
          </span>
          <h1 className="mt-6 text-xl font-semibold text-gray-900">Solicitação registrada em ambiente de demonstração</h1>
          <p className="mt-3 text-sm leading-relaxed text-pampa-muted">
            Nenhum pagamento foi processado e nenhuma cobrança foi realizada. Esta etapa é apenas a estrutura de
            finalização de compra, preparada para integração futura com meios de pagamento e transporte.
          </p>
          <Link to="/" className="mt-8 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
            Voltar para a loja
          </Link>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-store px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Finalização</h1>
        <p className="mt-3 text-sm text-pampa-muted">Seu carrinho está vazio.</p>
        <Link to="/" className="mt-6 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
          Continuar comprando
        </Link>
      </div>
    )
  }

  const inputClass = 'w-full border border-gray-300 px-3 py-2 text-sm'

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Finalização</h1>
      <p className="mt-2 text-xs text-pampa-muted">
        Ambiente de demonstração — nenhum pagamento será processado nesta etapa.
      </p>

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

      <ol className="mt-8 flex flex-wrap gap-4 border-b border-gray-200 pb-5">
        {steps.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center border text-xs font-semibold ${index <= step ? 'border-pampa-green bg-pampa-green text-white' : 'border-gray-300 text-pampa-muted'}`}>
              {index + 1}
            </span>
            <span className={`text-xs font-medium uppercase tracking-wide ${index <= step ? 'text-gray-900' : 'text-pampa-muted'}`}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {step === 0 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Identificação</h2>
              <input className={inputClass} placeholder="Nome completo" value={form.name} onChange={e => set('name', e.target.value)} />
              <input className={inputClass} type="email" placeholder="E-mail" value={form.email} onChange={e => set('email', e.target.value)} />
              <input className={inputClass} placeholder="Telefone" value={form.phone} onChange={e => set('phone', e.target.value)} />
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Endereço de entrega</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input className={inputClass} placeholder="CEP" value={form.cep} onChange={e => set('cep', e.target.value)} />
                <input className={inputClass} placeholder="Cidade" value={form.city} onChange={e => set('city', e.target.value)} />
                <input className={`${inputClass} sm:col-span-2`} placeholder="Endereço" value={form.address} onChange={e => set('address', e.target.value)} />
                <input className={inputClass} placeholder="Número" value={form.number} onChange={e => set('number', e.target.value)} />
                <input className={inputClass} placeholder="Complemento" value={form.complement} onChange={e => set('complement', e.target.value)} />
                <input className={inputClass} placeholder="Estado" value={form.state} onChange={e => set('state', e.target.value)} />
              </div>
              <fieldset className="mt-2">
                <legend className="text-sm font-semibold uppercase tracking-wide text-gray-900">Forma de envio</legend>
                <div className="mt-3 space-y-2">
                  {Object.entries(shippingLabels).map(([value, label]) => (
                    <label key={value} className="flex items-center gap-2 border border-gray-200 px-4 py-3 text-sm text-gray-700">
                      <input type="radio" name="shipping" value={value} checked={form.shipping === value} onChange={() => set('shipping', value)} className="accent-pampa-green" />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Forma de pagamento</h2>
              <div className="space-y-2">
                {Object.entries(paymentLabels).map(([value, label]) => (
                  <label key={value} className="flex items-center gap-2 border border-gray-200 px-4 py-3 text-sm text-gray-700">
                    <input type="radio" name="payment" value={value} checked={form.payment === value} onChange={() => set('payment', value)} className="accent-pampa-green" />
                    {label}
                  </label>
                ))}
              </div>
              <p className="text-xs text-pampa-muted">
                Nenhum dado de pagamento será solicitado ou processado nesta versão de demonstração.
              </p>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Revisão do pedido</h2>
              <dl className="space-y-2 text-sm text-gray-700">
                <div className="flex justify-between gap-4"><dt className="text-pampa-muted">Nome</dt><dd>{form.name || '—'}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-pampa-muted">E-mail</dt><dd>{form.email || '—'}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-pampa-muted">Envio</dt><dd className="text-right">{shippingLabels[form.shipping]}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-pampa-muted">Pagamento</dt><dd>{paymentLabels[form.payment]}</dd></div>
              </dl>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-900">Itens</p>
                <ul className="mt-2 space-y-2">
                  {cart.map(item => {
                    const unitPrice = priceForProductId(item.productId, item.price)
                    return (
                      <li key={item.key} className="flex justify-between gap-3 text-sm text-gray-700">
                        <span>{item.quantity}x {item.name}{item.variant ? ` (${item.variant})` : ''}</span>
                        <span>{formatPrice(lineTotal(unitPrice, item.quantity))}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <p className="border border-pampa-yellow/60 bg-[#FBF6E6] px-4 py-3 text-xs text-gray-700">
                Ao finalizar, você verá apenas uma confirmação de demonstração. Nenhum pagamento real será efetuado.
              </p>
            </>
          )}

          <div className="flex justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => setStep(prev => Math.max(0, prev - 1))}
              disabled={step === 0}
              className="border border-gray-300 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600 transition-colors hover:border-gray-400 disabled:opacity-40"
            >
              Voltar
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep(prev => Math.min(steps.length - 1, prev + 1))}
                className="bg-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]"
              >
                Continuar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDone(true)}
                className="bg-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]"
              >
                Finalizar (demonstração)
              </button>
            )}
          </div>
        </div>

        <aside className="h-fit border border-gray-200 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Resumo</h2>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            {cart.map(item => {
              const unitPrice = priceForProductId(item.productId, item.price)
              return (
                <li key={item.key} className="flex items-center gap-3">
                  <img src={item.image} alt="" className="h-14 w-11 object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate">{item.name}</p>
                    <p className="text-xs text-pampa-muted">Qtd. {item.quantity}</p>
                  </div>
                  <span className="text-xs">{formatPrice(lineTotal(unitPrice, item.quantity))}</span>
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="text-sm text-gray-900">Subtotal</span>
            <span className="text-lg font-semibold text-pampa-green">{formatPrice(cartSubtotal)}</span>
          </div>
          <p className="mt-2 text-[11px] text-pampa-muted">Frete calculado em integração futura.</p>
        </aside>
      </div>
    </div>
  )
}
