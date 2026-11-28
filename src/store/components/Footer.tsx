import { Link } from 'react-router-dom'
import { InstagramIcon, WhatsappIcon } from './Icons'
import { CuiaSymbol } from './BrandMarks'

const columns = [
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre a Pampa Store', to: '/pagina/sobre' },
      { label: 'Nossa história', to: '/pagina/historia' },
      { label: 'Política de privacidade', to: '/pagina/privacidade' },
      { label: 'Termos de uso', to: '/pagina/termos' },
    ],
  },
  {
    title: 'Atendimento',
    links: [
      { label: 'Fale conosco', to: '/pagina/contato' },
      { label: 'Trocas e devoluções', to: '/pagina/trocas' },
      { label: 'Perguntas frequentes', to: '/pagina/faq' },
      { label: 'Política de entrega', to: '/pagina/entrega' },
    ],
  },
  {
    title: 'Minha conta',
    links: [
      { label: 'Meus pedidos', to: '/conta' },
      { label: 'Meus dados', to: '/conta' },
      { label: 'Favoritos', to: '/favoritos' },
      { label: 'Acompanhar pedido', to: '/pagina/pedido' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-pampa-green text-white">
      <div className="mx-auto max-w-store px-4 py-14 sm:px-6">
        <div className="mb-10 flex justify-center border-b border-white/15 pb-8">
          <CuiaSymbol className="h-16 w-auto" />
        </div>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {columns.map(column => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-brand text-white/70">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map(link => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link to={link.to} className="text-sm text-white/85 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-brand text-white/70">Redes sociais</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-white/60" title="Canal a definir">
                  <InstagramIcon className="h-5 w-5" /> Instagram
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-white/60" title="Canal a definir">
                  <WhatsappIcon className="h-5 w-5" /> WhatsApp
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/50">Canais oficiais a serem definidos.</p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-brand text-white/60">Meios de pagamento</p>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4].map(item => (
                  <span key={item} className="flex h-7 w-11 items-center justify-center border border-white/25 text-[10px] text-white/40">
                    —
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-white/40">Espaço reservado para os meios de pagamento oficiais.</p>
            </div>
            <div className="text-[11px] text-white/50 sm:text-right">
              <p>Ambiente demonstrativo — catálogo em desenvolvimento.</p>
              <p className="mt-1">Identificação empresarial a ser inserida.</p>
              <p className="mt-1">© {year} Pampa Store. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
