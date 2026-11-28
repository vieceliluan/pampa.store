import { useState } from 'react'
import { faqs } from '../data'
import { ChevronDownIcon } from './Icons'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="mx-auto max-w-store px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-semibold uppercase tracking-wide text-gray-900 sm:text-[26px]">
          Perguntas frequentes
        </h2>
        <div className="mt-8 border-t border-gray-200">
          {faqs.map((item, index) => {
            const isOpen = open === index
            return (
              <div key={item.question} className="border-b border-gray-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-pampa-green"
                >
                  <span className="text-sm font-medium text-gray-900">{item.question}</span>
                  <ChevronDownIcon className={`h-4 w-4 shrink-0 text-pampa-green transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} aria-hidden={!isOpen}>
                  <div className="overflow-hidden">
                    <p className="pb-4 text-sm leading-relaxed text-pampa-muted">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
