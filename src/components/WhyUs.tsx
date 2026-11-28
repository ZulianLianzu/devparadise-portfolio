import CountUp from './CountUp'
import Reveal from './Reveal'
import { IconClockRing, IconGlobeGrid, IconLayers } from './Icons'
import { reasons } from '../data'

const stats = [
  { icon: IconClockRing, value: 7, prefix: '+', label: 'años de experiencia' },
  { icon: IconGlobeGrid, value: 2, prefix: '', label: 'países atendidos' },
  { icon: IconLayers, value: 4, prefix: '', label: 'áreas de servicio' },
]

export default function WhyUs() {
  return (
    <section id="por-que" className="scroll-mt-20 bg-gradient-to-b from-brand-50/60 to-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Por qué elegirnos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Experiencia, seriedad y resultados
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {stats.map(({ icon: Icon, value, prefix, label }, index) => (
            <Reveal key={label} delay={index * 80}>
              <div className="rounded-2xl border border-brand-100 bg-white p-7 text-center shadow-sm">
                <Icon size={26} className="mx-auto text-brand-600" />
                <p className="mt-3 text-4xl font-bold text-brand-700">
                  <CountUp value={value} prefix={prefix} />
                </p>
                <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="h-full rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
