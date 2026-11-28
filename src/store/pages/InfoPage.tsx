import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import { CuiaSymbol, FullLogo } from '../components/BrandMarks'

const titles: Record<string, string> = {
  sobre: 'Sobre a Pampa Store',
  historia: 'Nossa história',
  privacidade: 'Política de privacidade',
  termos: 'Termos de uso',
  contato: 'Fale conosco',
  trocas: 'Trocas e devoluções',
  faq: 'Perguntas frequentes',
  entrega: 'Política de entrega',
  pedido: 'Acompanhar pedido',
}

export default function InfoPage() {
  const { slug = '' } = useParams()
  const title = titles[slug] ?? 'Página'

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="mt-4 flex items-center gap-3">
        <CuiaSymbol className="h-9 w-auto" />
        <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">{title}</h1>
      </div>

      {(slug === 'sobre' || slug === 'historia') && (
        <div className="mt-6 flex justify-center bg-black p-8">
          <FullLogo className="w-[150px]" />
        </div>
      )}

      <div className="mt-6 max-w-2xl border border-gray-200 p-8">
        <p className="text-sm leading-relaxed text-pampa-muted">
          Conteúdo em desenvolvimento. As informações institucionais e comerciais definitivas serão publicadas nesta
          área na versão final da loja. Nenhuma política, dado empresarial ou condição comercial é exibida como
          definitiva nesta etapa.
        </p>
      </div>
    </div>
  )
}
