import { benefits } from '../data'
import { TruckIcon, ShieldIcon, HeadsetIcon, CardIcon } from './Icons'

const iconMap = {
  truck: TruckIcon,
  shield: ShieldIcon,
  headset: HeadsetIcon,
  card: CardIcon,
} as const

export default function BenefitsBar() {
  return (
    <section className="border-y border-gray-100 bg-white">
      <div className="mx-auto grid max-w-store grid-cols-2 gap-x-6 gap-y-8 px-4 py-8 sm:px-6 lg:grid-cols-4">
        {benefits.map(benefit => {
          const Icon = iconMap[benefit.icon]
          return (
            <div key={benefit.title} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-7 w-7 shrink-0 text-pampa-green" />
              <div>
                <p className="text-[13px] font-semibold text-gray-900">{benefit.title}</p>
                <p className="mt-1 text-xs text-pampa-muted">{benefit.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
