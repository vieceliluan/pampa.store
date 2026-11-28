import { Link } from 'react-router-dom'
import type { Category } from '../data'
import ProductImage from './ProductImage'

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to={`/categoria/${category.slug}`} className="group block">
      <div className="product-media product-media-square">
        <ProductImage
          src={category.image}
          alt={category.name}
          className="transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-3 text-center text-xs font-medium uppercase tracking-wide text-gray-800 transition-colors group-hover:text-pampa-green">
        {category.name}
      </p>
    </Link>
  )
}
