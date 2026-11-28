import { useState } from 'react'
import { Link } from 'react-router-dom'

type Mode = 'login' | 'register' | 'recover'

const tabs: { value: Mode; label: string }[] = [
  { value: 'login', label: 'Entrar' },
  { value: 'register', label: 'Criar conta' },
  { value: 'recover', label: 'Recuperar senha' },
]

export default function AccountPage() {
  const [mode, setMode] = useState<Mode>('login')
  const [message, setMessage] = useState('')
  const inputClass = 'w-full border border-gray-300 px-3 py-2 text-sm'

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setMessage('Funcionalidade de protótipo. A autenticação será integrada em uma etapa futura.')
  }

  return (
    <div className="mx-auto max-w-store px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold uppercase tracking-wide text-gray-900">Minha conta</h1>
      <p className="mt-2 text-xs text-pampa-muted">
        Área de demonstração. Não há autenticação real nesta versão.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[360px_1fr]">
        <div className="border border-gray-200 p-6">
          <div className="flex border-b border-gray-200">
            {tabs.map(tab => (
              <button
                key={tab.value}
                type="button"
                onClick={() => { setMode(tab.value); setMessage('') }}
                className={`-mb-px flex-1 border-b-2 px-2 py-3 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                  mode === tab.value ? 'border-pampa-green text-pampa-green' : 'border-transparent text-pampa-muted hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-5 space-y-3">
            {mode === 'register' && <input className={inputClass} placeholder="Nome completo" />}
            <input className={inputClass} type="email" placeholder="E-mail" required />
            {mode !== 'recover' && <input className={inputClass} type="password" placeholder="Senha" required />}
            {mode === 'register' && <input className={inputClass} type="password" placeholder="Confirmar senha" required />}
            <button type="submit" className="w-full bg-pampa-green px-4 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#03340c]">
              {mode === 'login' ? 'Entrar' : mode === 'register' ? 'Criar conta' : 'Enviar instruções'}
            </button>
          </form>

          {message && <p className="mt-4 border border-pampa-yellow/60 bg-[#FBF6E6] px-3 py-2 text-xs text-gray-700">{message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { title: 'Meus pedidos', text: 'O histórico de pedidos será exibido após a integração com o sistema de vendas.' },
            { title: 'Endereços', text: 'O gerenciamento de endereços será disponibilizado na versão final.' },
            { title: 'Dados pessoais', text: 'A edição de dados pessoais será integrada ao cadastro real de clientes.' },
            { title: 'Favoritos', text: 'Acesse rapidamente os produtos que você salvou.', to: '/favoritos' },
          ].map(card => (
            <div key={card.title} className="flex flex-col border border-gray-200 p-5">
              <h2 className="text-sm font-semibold text-gray-900">{card.title}</h2>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-pampa-muted">{card.text}</p>
              {card.to && (
                <Link to={card.to} className="mt-3 text-xs font-semibold uppercase tracking-wide text-pampa-green underline-offset-4 hover:underline">
                  Ver favoritos
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
