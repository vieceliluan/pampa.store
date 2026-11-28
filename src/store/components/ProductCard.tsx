import { Link } from 'react-router-dom'
import { formatPrice, type Product } from '../data'
import { useStore } from '../StoreContext'
import { HeartIcon } from './Icons'
import ProductImage from './ProductImage'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore()
  const favorite = isFavorite(product.id)
  const secondary = product.images[1]

  return (
    <div className="flex h-full flex-col bg-white">
      <div className={`product-media product-media-square ${secondary ? 'product-image-swap' : ''}`}>
        <Link to={`/produto/${product.slug}`} className="block h-full w-full" aria-label={product.name}>
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            fit={product.imageFit}
            className="product-image-main relative z-10 transition-opacity duration-300"
          />
          {secondary && (
            <ProductImage
              src={secondary}
              alt=""
              fit={product.imageFit}
              className="product-image-secondary absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
            />
          )}
        </Link>

        {product.badge && (
          <span className="absolute left-0 top-0 z-20 bg-pampa-green px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          aria-pressed={favorite}
          className={`absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center bg-white/90 transition-colors hover:bg-white ${favorite ? 'text-pampa-green' : 'text-gray-500 hover:text-pampa-green'}`}
        >
          <HeartIcon filled={favorite} className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-3 text-left">
        <Link to={`/produto/${product.slug}`}>
          <h3 className="line-clamp-2 h-[2.4rem] overflow-hidden text-[13px] font-medium leading-snug text-gray-800 transition-colors hover:text-pampa-green">
            {product.name}
          </h3>
        </Link>
        <div className="flex h-[2.75rem] flex-col justify-end">
          {product.oldPrice ? (
            <p className="text-xs leading-4 text-pampa-muted line-through">{formatPrice(product.oldPrice)}</p>
          ) : (
            <span aria-hidden="true" className="select-none text-xs leading-4 text-transparent">
              &nbsp;
            </span>
          )}
          <p className="text-lg font-semibold leading-7 text-pampa-green">{formatPrice(product.price)}</p>
        </div>
        <p className="flex h-4 items-center text-[11px] text-pampa-muted">
          ou {product.installments}x de {formatPrice(product.price / product.installments)}
        </p>
        <p className={`flex h-4 items-center text-[11px] ${product.pixDiscount ? 'font-medium text-pampa-green' : 'select-none text-transparent'}`}>
          {product.pixDiscount ? `${product.pixDiscount}% de desconto no Pix` : '\u00A0'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, 1)}
        disabled={!product.inStock}
        className="mt-3 border border-pampa-green px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-transparent disabled:text-gray-400"
      >
        {product.inStock ? 'Adicionar ao carrinho' : 'Indisponível'}
      </button>
    </div>
  )
}
