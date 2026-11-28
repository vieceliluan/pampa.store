import type { Category } from '../data'
import CategoryCard from './CategoryCard'

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-store px-4 py-12 sm:px-6 lg:py-16">
      <h2 className="text-center text-2xl font-semibold uppercase tracking-wide text-gray-900 sm:text-[26px]">
        Categorias
      </h2>
      <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible lg:grid-cols-6">
        {categories.map(category => (
          <div key={category.slug} className="w-36 shrink-0 sm:w-auto">
            <CategoryCard category={category} />
          </div>
        ))}
      </div>
    </section>
  )
}
