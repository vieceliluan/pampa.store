import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-store px-4 py-24 text-center sm:px-6">
      <p className="text-5xl font-bold text-pampa-green">404</p>
      <h1 className="mt-4 text-2xl font-semibold uppercase tracking-wide text-gray-900">Página não encontrada</h1>
      <p className="mt-2 text-sm text-pampa-muted">O endereço acessado não existe ou foi movido.</p>
      <Link to="/" className="mt-6 inline-block border border-pampa-green px-6 py-3 text-xs font-semibold uppercase tracking-wide text-pampa-green transition-colors hover:bg-pampa-green hover:text-white">
        Voltar para a loja
      </Link>
    </div>
  )
}
