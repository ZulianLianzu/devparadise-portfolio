import { IconCheck } from './Icons'
import Reveal from './Reveal'
import { services } from '../data'

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Servicios</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Lo que hacemos por tu negocio
          </h2>
          <p className="mt-4 text-slate-600">
            Desarrollamos, integramos y automatizamos con un solo objetivo: que tu operación sea más rápida, clara y confiable.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, items }, index) => (
            <Reveal key={title} delay={index * 80}>
              <article className="group h-full rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon size={24} strokeWidth={1.9} />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                      <IconCheck size={15} className="mt-0.5 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
