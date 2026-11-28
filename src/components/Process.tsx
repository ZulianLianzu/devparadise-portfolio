import Reveal from './Reveal'
import { steps } from '../data'

export default function Process() {
  return (
    <section id="proceso" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Cómo trabajamos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Un proceso claro de principio a fin
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-brand-100 md:block" />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90}>
              <div className="relative text-center">
                <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-200 bg-white text-sm font-bold text-brand-700 shadow-sm">
                  {index + 1}
                </div>
                <h3 className="mt-5 font-bold text-slate-900">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
