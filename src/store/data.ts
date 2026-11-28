export type PlaceholderTone = 'light' | 'green'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function placeholder(label: string, width: number, height: number, tone: PlaceholderTone = 'light'): string {
  const bg = tone === 'green' ? '#04400F' : '#F5F5F5'
  const border = tone === 'green' ? '#1F6B32' : '#E5E5E5'
  const text = tone === 'green' ? '#FFFFFF' : '#666666'
  const accent = tone === 'green' ? '#E8B923' : '#C62828'
  const fontSize = Math.max(14, Math.round(width / 24))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${bg}"/><rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="none" stroke="${border}"/><line x1="0" y1="${Math.round(height * 0.88)}" x2="${Math.round(width * 0.16)}" y2="${Math.round(height * 0.88)}" stroke="${accent}" stroke-width="2"/><text x="50%" y="50%" fill="${text}" font-family="Montserrat, Arial, sans-serif" font-size="${fontSize}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${escapeXml(label)}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export interface Subcategory {
  slug: string
  name: string
}

export interface Category {
  slug: string
  name: string
  image: string
  subcategories: Subcategory[]
}

export interface Product {
  id: string
  slug: string
  code: string
  name: string
  category: string
  subcategory?: string
  price: number
  oldPrice?: number
  pixDiscount?: number
  installments: number
  badge?: string
  isLaunch?: boolean
  isBestSeller?: boolean
  material: string
  brand: string
  description: string
  features: string[]
  dimensions: string
  materials: string
  care: string
  inStock: boolean
  images: string[]
  imageFit?: 'cover' | 'contain'
}

export interface NavLink {
  label: string
  to: string
  children?: Subcategory[]
}

export interface Benefit {
  icon: 'truck' | 'shield' | 'headset' | 'card'
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface HeroSlide {
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  href: string
  image: string
  theme: 'light' | 'dark'
  align: 'left' | 'right'
  imagePosition?: string
}

export interface PromoBannerData {
  title: string
  subtitle: string
  cta: string
  href: string
  tone: PlaceholderTone
  image?: string
}

const all: Subcategory = { slug: 'todas', name: 'Todas' }

export const categories: Category[] = [
  {
    slug: 'cuias',
    name: 'Cuias',
    image: '/img/cuias-sem-texto/cuia-tradicional-porongo-1024-1.jpg',
    subcategories: [all, { slug: 'tradicionais', name: 'Tradicionais' }, { slug: 'personalizadas', name: 'Personalizadas' }, { slug: 'premium', name: 'Premium' }],
  },
  {
    slug: 'bombas',
    name: 'Bombas',
    image: '/img/bombas-sem-texto/bomba-inox-tradicional-1024-1.jpg',
    subcategories: [all, { slug: 'inox', name: 'Inox' }, { slug: 'alpaca', name: 'Alpaca' }, { slug: 'especiais', name: 'Modelos especiais' }],
  },
  {
    slug: 'erva-mate',
    name: 'Erva-mate',
    image: '/img/erva-mate-sem-texto/erva-mate-tradicional-1kg-1024-1.jpg',
    subcategories: [all],
  },
  {
    slug: 'termicas',
    name: 'Térmicas',
    image: '/img/termicas/termica-chimarrao-1l-1024-01.jpg',
    subcategories: [all],
  },
  {
    slug: 'kits',
    name: 'Kits',
    image: '/img/kits/kit-premium-completo-1024-01.jpg',
    subcategories: [all, { slug: 'iniciantes', name: 'Iniciantes' }, { slug: 'presentes', name: 'Presentes' }, { slug: 'premium', name: 'Premium' }],
  },
  {
    slug: 'acessorios',
    name: 'Acessórios',
    image: '/img/acessorios/porta-cuia-couro-1024-01.jpg',
    subcategories: [all],
  },
]

export const navLinks: NavLink[] = [
  { label: 'Início', to: '/' },
  { label: 'Lançamentos', to: '/categoria/lancamentos' },
  { label: 'Cuias', to: '/categoria/cuias', children: categories[0].subcategories },
  { label: 'Bombas', to: '/categoria/bombas', children: categories[1].subcategories },
  { label: 'Erva-mate', to: '/categoria/erva-mate' },
  { label: 'Térmicas', to: '/categoria/termicas' },
  { label: 'Kits', to: '/categoria/kits', children: categories[4].subcategories },
  { label: 'Acessórios', to: '/categoria/acessorios' },
  { label: 'Ofertas', to: '/categoria/ofertas' },
]

interface ProductInput {
  slug: string
  name: string
  category: string
  subcategory?: string
  price: number
  oldPrice?: number
  pix?: number
  badge?: string
  launch?: boolean
  best?: boolean
  material?: string
  images?: string[]
  imageFit?: 'cover' | 'contain'
}

function p(input: ProductInput): Product {
  return {
    id: input.slug,
    slug: input.slug,
    code: `PS-${input.slug.toUpperCase().slice(0, 8)}`,
    name: input.name,
    category: input.category,
    subcategory: input.subcategory,
    price: input.price,
    oldPrice: input.oldPrice && input.oldPrice > input.price ? input.oldPrice : undefined,
    pixDiscount: input.pix,
    installments: input.price >= 300 ? 6 : 3,
    badge: input.badge,
    isLaunch: input.launch,
    isBestSeller: input.best,
    material: input.material ?? 'Material demonstrativo',
    brand: 'Pampa Store',
    description: `Produto demonstrativo "${input.name}", criado para desenvolvimento do catálogo. As descrições, imagens e informações comerciais definitivas serão inseridas posteriormente.`,
    features: ['Produto demonstrativo', 'Imagens provisórias', 'Informações comerciais a definir'],
    dimensions: 'Dimensões provisórias',
    materials: input.material ?? 'Material provisório',
    care: 'Orientações de conservação serão informadas na versão final.',
    inStock: true,
    images: input.images ?? [placeholder(`${input.name} — foto 1`, 800, 1000), placeholder(`${input.name} — foto 2`, 800, 1000, 'green')],
    imageFit: input.imageFit ?? (['cuias', 'bombas', 'erva-mate', 'termicas', 'kits', 'acessorios'].includes(input.category) ? 'contain' : 'cover'),
  }
}

export const products: Product[] = [
  p({
    slug: 'cuia-tradicional-porongo',
    name: 'Cuia Tradicional em Porongo',
    category: 'cuias',
    subcategory: 'tradicionais',
    price: 59.9,
    material: 'Porongo',
    best: true,
    images: ['/img/cuias-sem-texto/cuia-tradicional-porongo-1024-1.jpg', '/img/cuias-sem-texto/cuia-tradicional-porongo-1024-2.jpg'],
  }),
  p({
    slug: 'cuia-premium-bordada',
    name: 'Cuia Premium Bordada',
    category: 'cuias',
    subcategory: 'premium',
    price: 119.9,
    oldPrice: 249.9,
    pix: 5,
    badge: 'Novo',
    launch: true,
    material: 'Porongo e couro',
    images: ['/img/cuias-sem-texto/cuia-premium-bordada-1024-1.jpg', '/img/cuias-sem-texto/cuia-premium-bordada-1024-2.jpg'],
  }),
  p({
    slug: 'cuia-personalizada-iniciais',
    name: 'Cuia Personalizada com Iniciais',
    category: 'cuias',
    subcategory: 'personalizadas',
    price: 59.9,
    material: 'Porongo',
    launch: true,
    images: ['/img/cuias-sem-texto/cuia-personalizada-iniciais-1024-1.jpg', '/img/cuias-sem-texto/cuia-personalizada-iniciais-1024-2.jpg'],
  }),
  p({
    slug: 'cuia-tradicional-pequena',
    name: 'Cuia Tradicional Pequena',
    category: 'cuias',
    subcategory: 'tradicionais',
    price: 39.9,
    oldPrice: 99.9,
    badge: 'Oferta',
    material: 'Porongo',
    images: ['/img/cuias-sem-texto/cuia-tradicional-pequena-1024-1.jpg', '/img/cuias-sem-texto/cuia-tradicional-pequena-1024-2.jpg'],
  }),
  p({
    slug: 'cuia-premium-esculpida',
    name: 'Cuia Premium Esculpida',
    category: 'cuias',
    subcategory: 'premium',
    price: 149.9,
    material: 'Madeira nobre',
    launch: true,
    images: ['/img/cuias-sem-texto/cuia-premium-esculpida-1024-1.jpg', '/img/cuias-sem-texto/cuia-premium-esculpida-1024-2.jpg'],
  }),
  p({
    slug: 'bomba-inox-tradicional',
    name: 'Bomba Inox Tradicional',
    category: 'bombas',
    subcategory: 'inox',
    price: 39.9,
    material: 'Aço inox',
    best: true,
    images: ['/img/bombas-sem-texto/bomba-inox-tradicional-1024-1.jpg', '/img/bombas-sem-texto/bomba-inox-tradicional-1024-2.jpg'],
  }),
  p({
    slug: 'bomba-inox-premium',
    name: 'Bomba Inox Premium',
    category: 'bombas',
    subcategory: 'inox',
    price: 89.9,
    oldPrice: 139.9,
    pix: 5,
    launch: true,
    material: 'Aço inox',
    images: ['/img/bombas-sem-texto/bomba-inox-premium-1024-1.jpg', '/img/bombas-sem-texto/bomba-inox-premium-1024-2.jpg'],
  }),
  p({
    slug: 'bomba-alpaca',
    name: 'Bomba em Alpaca',
    category: 'bombas',
    subcategory: 'alpaca',
    price: 219.9,
    material: 'Alpaca',
    images: ['/img/bombas-sem-texto/bomba-alpaca-1024-1.jpg', '/img/bombas-sem-texto/bomba-alpaca-1024-2.jpg'],
  }),
  p({
    slug: 'bomba-modelo-especial',
    name: 'Bomba Modelo Especial',
    category: 'bombas',
    subcategory: 'especiais',
    price: 159.9,
    material: 'Alpaca e inox',
    badge: 'Novo',
    images: ['/img/bombas-sem-texto/bomba-modelo-especial-1024-1.jpg', '/img/bombas-sem-texto/bomba-modelo-especial-1024-2.jpg'],
  }),
  p({
    slug: 'erva-mate-tradicional-1kg',
    name: 'Erva-mate Tradicional 1kg',
    category: 'erva-mate',
    price: 21.9,
    material: 'Erva-mate',
    best: true,
    images: ['/img/erva-mate-sem-texto/erva-mate-tradicional-1kg-1024-1.jpg', '/img/erva-mate-sem-texto/erva-mate-tradicional-1kg-1024-2.jpg'],
  }),
  p({
    slug: 'erva-mate-premium-500g',
    name: 'Erva-mate Premium 500g',
    category: 'erva-mate',
    price: 17.9,
    material: 'Erva-mate',
    launch: true,
    images: ['/img/erva-mate-sem-texto/erva-mate-premium-500g-1024-1.jpg', '/img/erva-mate-sem-texto/erva-mate-premium-500g-1024-2.jpg'],
  }),
  p({
    slug: 'termica-chimarrao-1l',
    name: 'Térmica para Chimarrão 1L',
    category: 'termicas',
    price: 99.9,
    oldPrice: 129.9,
    badge: 'Oferta',
    material: 'Aço inox',
    images: ['/img/termicas/termica-chimarrao-1l-1024-01.jpg', '/img/termicas/termica-chimarrao-1l-1024-02.jpg'],
  }),
  p({
    slug: 'termica-compacta-600ml',
    name: 'Térmica Compacta 600ml',
    category: 'termicas',
    price: 69.9,
    material: 'Aço inox',
    images: ['/img/termicas/termica-compacta-600ml-1024-01.jpg', '/img/termicas/termica-compacta-600ml-1024-02.jpg'],
  }),
  p({
    slug: 'kit-chimarrao-iniciante',
    name: 'Kit Chimarrão Iniciante',
    category: 'kits',
    subcategory: 'iniciantes',
    price: 109.9,
    oldPrice: 219.9,
    pix: 5,
    badge: 'Kit',
    launch: true,
    material: 'Kit demonstrativo',
    images: ['/img/kits/kit-chimarrao-iniciante-1024-01.jpg', '/img/kits/kit-chimarrao-iniciante-1024-02.jpg'],
  }),
  p({
    slug: 'kit-presente-premium',
    name: 'Kit Presente Premium',
    category: 'kits',
    subcategory: 'presentes',
    price: 219.9,
    launch: true,
    material: 'Kit demonstrativo',
    images: ['/img/kits/kit-presente-premium-1024-01.jpg', '/img/kits/kit-presente-premium-1024-02.jpg'],
  }),
  p({
    slug: 'kit-premium-completo',
    name: 'Kit Premium Completo',
    category: 'kits',
    subcategory: 'premium',
    price: 399.9,
    best: true,
    material: 'Kit demonstrativo',
    images: ['/img/kits/kit-premium-completo-1024-01.jpg', '/img/kits/kit-premium-completo-1024-02.jpg'],
  }),
  p({
    slug: 'porta-cuia-couro',
    name: 'Porta-cuia em Couro',
    category: 'acessorios',
    price: 39.9,
    material: 'Couro',
    images: ['/img/acessorios/porta-cuia-couro-1024-01.jpg', '/img/acessorios/porta-cuia-couro-1024-02.jpg'],
  }),
  p({
    slug: 'estojo-chimarrao',
    name: 'Estojo para Chimarrão',
    category: 'acessorios',
    price: 59.9,
    material: 'Couro',
    images: ['/img/acessorios/estojo-chimarrao-1024-01.jpg', '/img/acessorios/estojo-chimarrao-1024-02.jpg'],
  }),
  p({
    slug: 'limpador-bomba',
    name: 'Limpador de Bomba',
    category: 'acessorios',
    price: 6.9,
    material: 'Material demonstrativo',
    images: ['/img/acessorios/limpador-bomba-1024-01.jpg', '/img/acessorios/limpador-bomba-1024-02.jpg'],
  }),
  p({
    slug: 'chaveiro-pampa',
    name: 'Chaveiro Pampa',
    category: 'acessorios',
    price: 19.9,
    material: 'Metal',
    images: ['/img/acessorios/chaveiro-pampa-1024-01.jpg', '/img/acessorios/chaveiro-pampa-1024-02.jpg'],
  }),
]

export const benefits: Benefit[] = [
  { icon: 'truck', title: 'Entrega para todo o Brasil', description: 'Envio para todas as regiões.' },
  { icon: 'shield', title: 'Compra segura', description: 'Ambiente preparado para transações protegidas.' },
  { icon: 'headset', title: 'Atendimento personalizado', description: 'Suporte para ajudar na escolha.' },
  { icon: 'card', title: 'Condições especiais', description: 'Opções de pagamento a definir.' },
]

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: 'Nova coleção',
    title: 'Tradição que acompanha o teu dia',
    subtitle: 'Cuia, bomba e erva-mate selecionadas para o teu chimarrão.',
    cta: 'Ver lançamentos',
    href: '/categoria/lancamentos',
    image: '/img/banners/banner-01-tradicao.jpg',
    theme: 'light',
    align: 'left',
    imagePosition: '62% center',
  },
  {
    eyebrow: 'Cuias premium',
    title: 'Peças para o teu ritual',
    subtitle: 'Acabamentos e materiais escolhidos com cuidado.',
    cta: 'Explorar cuias',
    href: '/categoria/cuias',
    image: '/img/banners/banner-02-ritual.jpg',
    theme: 'light',
    align: 'right',
    imagePosition: '50% center',
  },
  {
    eyebrow: 'Kits completos',
    title: 'Tudo pronto para começar',
    subtitle: 'Conjuntos para iniciantes e presentes.',
    cta: 'Ver kits',
    href: '/categoria/kits',
    image: '/img/banners/banner-03-kits.jpg',
    theme: 'dark',
    align: 'right',
    imagePosition: '45% center',
  },
]

export const promoTwin: PromoBannerData[] = [
  {
    title: 'Cuias premium',
    subtitle: 'Detalhes que fazem a diferença.',
    cta: 'Conhecer',
    href: '/categoria/cuias',
    tone: 'light',
    image: '/img/promos/promo-cuias-premium.jpg',
  },
  {
    title: 'Kits para presentear',
    subtitle: 'Conjuntos completos.',
    cta: 'Ver kits',
    href: '/categoria/kits',
    tone: 'green',
    image: '/img/promos/promo-kits-presentear.jpg',
  },
]

export const promoWide: PromoBannerData = {
  title: 'Bombas e acessórios',
  subtitle: 'Complete o teu conjunto.',
  cta: 'Explorar',
  href: '/categoria/bombas',
  tone: 'green',
  image: '/img/promos/promo-bombas-acessorios.jpg',
}

export const faqs: FaqItem[] = [
  { question: 'Como realizar uma compra?', answer: 'Navegue pelo catálogo, escolha os produtos, adicione ao carrinho e siga para o checkout. As condições comerciais definitivas serão informadas na versão final da loja.' },
  { question: 'Quais são as formas de pagamento?', answer: 'As formas de pagamento serão disponibilizadas na versão comercial. O checkout desta etapa é apenas uma estrutura de demonstração.' },
  { question: 'Como funciona a entrega?', answer: 'As opções e prazos de entrega serão definidos na versão final. O cálculo de frete será integrado posteriormente.' },
  { question: 'Como solicitar uma troca?', answer: 'A política de trocas será publicada na versão comercial da loja.' },
  { question: 'Como conservar minha cuia?', answer: 'As orientações de conservação acompanharão cada produto na versão final do catálogo.' },
  { question: 'Como entrar em contato com a loja?', answer: 'Os canais oficiais de atendimento serão informados no rodapé e na página de contato.' },
]

export function findProduct(slug: string): Product | undefined {
  return products.find(product => product.slug === slug)
}

export function findProductById(id: string): Product | undefined {
  return products.find(product => product.id === id)
}

export function priceForProductId(id: string, fallback: number): number {
  return findProductById(id)?.price ?? fallback
}

export function getCategory(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug)
}

export function productsForCategory(slug: string, subcategory?: string): Product[] {
  if (slug === 'lancamentos') return products.filter(product => product.isLaunch)
  if (slug === 'ofertas') return products.filter(product => product.oldPrice)
  if (slug === 'mais-vendidos') return products.filter(product => product.isBestSeller)
  const base = products.filter(product => product.category === slug)
  if (!subcategory || subcategory === 'todas') return base
  return base.filter(product => product.subcategory === subcategory)
}

function normalizeSearchTerm(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function searchProducts(query: string): Product[] {
  const term = normalizeSearchTerm(query)
  if (!term) return []
  return products.filter(product => {
    const category = categories.find(item => item.slug === product.category)
    const haystack = normalizeSearchTerm(
      [
        product.name,
        product.category,
        product.subcategory ?? '',
        category?.name ?? '',
        product.material,
        product.brand,
      ].join(' '),
    )
    return haystack.includes(term)
  })
}

export const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function lineTotal(price: number, quantity: number): number {
  return roundMoney(price * quantity)
}

export const FREE_SHIPPING_THRESHOLD = 149.9

export function formatPrice(value: number): string {
  return brlFormatter.format(roundMoney(value))
}


