import { MinusIcon, PlusIcon } from './Icons'

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}) {
  const dec = () => onChange(Math.max(min, value - 1))
  const inc = () => onChange(Math.min(max, value + 1))

  return (
    <div className="inline-flex items-center border border-gray-300">
      <button
        type="button"
        onClick={dec}
        disabled={value <= min}
        className="flex h-10 w-10 items-center justify-center text-pampa-green transition-colors hover:bg-pampa-light disabled:opacity-40"
        aria-label="Diminuir quantidade"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="w-10 text-center text-sm font-medium">{value}</span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= max}
        className="flex h-10 w-10 items-center justify-center text-pampa-green transition-colors hover:bg-pampa-light disabled:opacity-40"
        aria-label="Aumentar quantidade"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  )
}
