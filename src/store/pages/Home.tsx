import { categories, getCategory, products, productsForCategory, promoTwin, promoWide } from '../data'
import BenefitsBar from '../components/BenefitsBar'
import CategoryGrid from '../components/CategoryGrid'
import FAQ from '../components/FAQ'
import HeroBanner from '../components/HeroBanner'
import ProductCarousel from '../components/ProductCarousel'
import ProductTabs from '../components/ProductTabs'
import PromotionalBanner from '../components/PromotionalBanner'

export default function Home() {
  const launches = products.filter(product => product.isLaunch)
  const bestSellers = products.filter(product => product.isBestSeller)
  const cuias = productsForCategory('cuias')
  const bombas = productsForCategory('bombas')
  const kits = productsForCategory('kits')

  return (
    <div>
      <HeroBanner />
      <BenefitsBar />
      <CategoryGrid categories={categories} />

      <ProductCarousel
        eyebrow="Novidades"
        title="Lançamentos"
        description="As peças mais recentes do catálogo demonstrativo."
        products={launches}
        viewAllHref="/categoria/lancamentos"
        centered
      />

      <PromotionalBanner banners={promoTwin} />

      <ProductTabs
        title="Cuias"
        tabs={getCategory('cuias')?.subcategories ?? []}
        products={cuias}
        viewAllHref="/categoria/cuias"
      />

      <ProductTabs
        title="Bombas"
        tabs={getCategory('bombas')?.subcategories ?? []}
        products={bombas}
        viewAllHref="/categoria/bombas"
      />

      <PromotionalBanner banners={[promoWide]} />

      <ProductTabs
        title="Kits de chimarrão"
        tabs={getCategory('kits')?.subcategories ?? []}
        products={kits}
        viewAllHref="/categoria/kits"
      />

      <ProductCarousel
        eyebrow="Favoritos da casa"
        title="Mais vendidos"
        description="Seleção demonstrativa de produtos em destaque."
        products={bestSellers}
        viewAllHref="/categoria/mais-vendidos"
        viewAllLabel="Ver mais vendidos"
        centered
      />

      <FAQ />
    </div>
  )
}
