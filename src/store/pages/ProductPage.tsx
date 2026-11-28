import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findProduct, formatPrice, getCategory, products } from '../data'
import { useStore } from '../StoreContext'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductGallery from '../components/ProductGallery'
import ProductGrid from '../components/ProductGrid'
import QuantitySelector from '../components/QuantitySelector'
import FAQ from '../components/FAQ'
import { ChevronDownIcon, ShieldIcon, TruckIcon } from '../components/Icons'

function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t border-gray-200">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.title} className="border-b border-gray-200">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-gray-900 transition-colors hover:text-pampa-green"
            >
              {item.title}
              <ChevronDownIcon className={`h-4 w-4 shrink-0 text-pampa-green transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} aria-hidden={!isOpen}>
              <div className="overflow-hidden">
                <p className="pb-4 text-sm leading-relaxed text-pampa-muted whitespace-pre-line">{item.body}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = findProduct(slug)
  const { addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [variant, setVariant] = useState('Padrão')
  const [cep, setCep] = useState('')
  const [cepMessage, setCepMessage] = useState('')

  useEffect(() => {
    setQuantity(1)
    setVariant('Padrão')
    setCep('')
    setCepMessage('')
  }, [slug])

  if (!product) {
    return (
      <div className="mx-auto max-w-store px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-gray-900">Produto não encontrado</h1>
        <p className="mt-2 text-sm text-pampa-muted">O produto que você procura não está disponível.</p>
        <Link to="/" className="mt-6 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
          Voltar para a loja
        </Link>
      </div>
    )
  }

  const category = getCategory(product.category)
  const related = products
    .filter(item => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  const consultCep = (event: React.FormEvent) => {
    event.preventDefault()
    if (!cep.trim()) return
    setCepMessage('A consulta de frete será disponibilizada na versão final da loja.')
  }

  const accordionItems = [
    { title: 'Descrição', body: product.description },
    { title: 'Características técnicas', body: product.features.join('\n') },
    { title: 'Dimensões', body: product.dimensions },
    { title: 'Materiais', body: product.materials },
    { title: 'Orientações de conservação', body: product.care },
    { title: 'Entrega e troca', body: 'As condições de entrega e troca serão informadas na versão comercial da loja.' },
  ]

  return (
    <div className="mx-auto max-w-store px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: category?.name ?? 'Produtos', to: `/categoria/${product.category}` }, { label: product.name }]} />

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <ProductGallery key={product.id} images={product.images} name={product.name} fit={product.imageFit} />

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-brand text-pampa-red">{category?.name}</p>
          <h1 className="mt-1 text-2xl font-semibold text-gray-900 sm:text-3xl">{product.name}</h1>
          <p className="mt-1 text-xs text-pampa-muted">Código: {product.code}</p>

          <div className="mt-5">
            {product.oldPrice && <p className="text-sm text-pampa-muted line-through">{formatPrice(product.oldPrice)}</p>}
            <p className="text-2xl font-semibold text-pampa-green sm:text-[28px]">{formatPrice(product.price)}</p>
            <p className="mt-1 text-xs text-pampa-muted">ou {product.installments}x de {formatPrice(product.price / product.installments)}</p>
            {product.pixDiscount && <p className="mt-1 text-xs font-medium text-pampa-green">{product.pixDiscount}% de desconto no Pix</p>}
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-900">Acabamento</p>
            <div className="mt-2 flex gap-2">
              {['Padrão', 'Premium'].map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setVariant(option)}
                  className={`border px-4 py-2 text-sm transition-colors ${variant === option ? 'border-pampa-green bg-pampa-green text-white' : 'border-gray-300 text-gray-700 hover:border-pampa-green'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <p className={`mt-5 text-sm font-medium ${product.inStock ? 'text-pampa-green' : 'text-pampa-red'}`}>
            {product.inStock ? 'Em estoque' : 'Indisponível'}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <button
              type="button"
              onClick={() => addToCart(product, quantity, variant)}
              disabled={!product.inStock}
              className="h-12 flex-1 bg-pampa-green px-6 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
            >
              Adicionar ao carrinho
            </button>
          </div>

          <form onSubmit={consultCep} className="mt-6 border-t border-gray-200 pt-5">
            <label htmlFor="cep" className="text-xs font-semibold uppercase tracking-wide text-gray-900">Consultar frete</label>
            <div className="mt-2 flex gap-2">
              <input
                id="cep"
                value={cep}
                onChange={event => setCep(event.target.value)}
                inputMode="numeric"
                placeholder="Informe o CEP"
                className="w-full border border-gray-300 px-3 py-2 text-sm"
              />
              <button type="submit" className="border border-pampa-green px-4 py-2 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
                Consultar
              </button>
            </div>
            {cepMessage && <p className="mt-2 text-xs text-pampa-muted">{cepMessage}</p>}
          </form>

          <div className="mt-6 flex flex-col gap-2 border-t border-gray-200 pt-5 text-xs text-pampa-muted">
            <span className="flex items-center gap-2"><TruckIcon className="h-4 w-4 text-pampa-green" /> Entrega para todo o Brasil</span>
            <span className="flex items-center gap-2"><ShieldIcon className="h-4 w-4 text-pampa-green" /> Ambiente preparado para compra segura</span>
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Informações do produto</h2>
        <div className="mt-4">
          <Accordion items={accordionItems} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-900">Produtos relacionados</h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </section>
      )}

      <FAQ />
    </div>
  )
}
