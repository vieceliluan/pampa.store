import { NavLink } from 'react-router-dom'
import { navLinks } from '../data'
import { ChevronDownIcon } from './Icons'

export default function Navigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  if (mobile) {
    return (
      <nav className="flex flex-col">
        {navLinks.map(link => (
          <div key={link.label} className="border-b border-gray-100 py-1">
            <NavLink
              to={link.to}
              end={link.to === '/'}
              onClick={onNavigate}
              className={({ isActive }) =>
                `block py-2 text-sm font-medium uppercase tracking-wide transition-colors ${isActive ? 'text-pampa-green' : 'text-gray-800 hover:text-pampa-green'}`
              }
            >
              {link.label}
            </NavLink>
            {link.children && (
              <div className="flex flex-col pb-1 pl-3">
                {link.children.filter(child => child.slug !== 'todas').map(child => (
                  <NavLink
                    key={child.slug}
                    to={`/categoria/${link.to.split('/').pop()}?sub=${child.slug}`}
                    onClick={onNavigate}
                    className="py-1.5 text-xs text-pampa-muted transition-colors hover:text-pampa-green"
                  >
                    {child.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    )
  }

  return (
    <nav className="mx-auto max-w-store px-4 sm:px-6" aria-label="Categorias">
      <ul className="flex items-center justify-center gap-1">
        {navLinks.map(link => (
          <li key={link.label} className="group relative">
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1 px-3 py-3.5 text-[13px] font-medium uppercase tracking-wide transition-colors duration-300 ${
                  isActive ? 'bg-[#236331] text-white' : 'text-white/85 hover:bg-[#236331] hover:text-white'
                }`
              }
            >
              {link.label}
              {link.children && <ChevronDownIcon className="h-3 w-3 opacity-70" />}
            </NavLink>
            {link.children && (
              <div className="invisible absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 border border-gray-100 bg-white py-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {link.children.map(child => (
                  <NavLink
                    key={child.slug}
                    to={`/categoria/${link.to.split('/').pop()}${child.slug !== 'todas' ? `?sub=${child.slug}` : ''}`}
                    className="block px-4 py-2 text-xs text-gray-700 transition-colors hover:bg-pampa-light hover:text-pampa-green"
                  >
                    {child.name}
                  </NavLink>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
