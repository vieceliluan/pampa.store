import { Link } from 'react-router-dom'
import { Wordmark } from './BrandMarks'

export default function Logo({ centered = false }: { centered?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="Pampa Store — página inicial"
      className={`isolate inline-flex items-center justify-center bg-pampa-green px-3 py-2 transition-colors duration-300 hover:bg-[#236331] sm:px-4 ${centered ? 'mx-auto' : ''}`}
    >
      <Wordmark decorative className="w-[110px] sm:w-[150px] lg:w-[170px]" />
    </Link>
  )
}
