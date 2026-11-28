import { IconQuote, IconStar } from './Icons'
import Reveal from './Reveal'
import { testimonials } from '../data'

export default function Testimonials() {
  return (
    <section id="testimonios" className="scroll-mt-20 bg-brand-50/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Testimonios</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map(({ quote, sector }, index) => (
            <Reveal key={sector} delay={index * 90}>
              {/* Reemplazar por testimonio real antes de publicar */}
              <article className="flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <IconQuote size={28} className="text-brand-200" />
                  <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                    Caso ilustrativo
                  </span>
                </div>
                <div className="mt-3 flex gap-0.5 text-brand-500" role="img" aria-label="Calificación ilustrativa de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <IconStar key={star} size={15} />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">“{quote}”</p>
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {sector}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Los textos anteriores son ilustrativos y se sustituirán por reseñas reales antes de publicar.
        </p>
      </div>
    </section>
  )
}
