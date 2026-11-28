import { useState } from 'react'
import { IconArrowUpRight, IconExternal, IconGrid, IconList } from './Icons'
import Reveal from './Reveal'
import { projects } from '../data'

export default function Projects() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const isList = view === 'list'

  return (
    <section id="proyectos" className="scroll-mt-20 bg-slate-50/70 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Proyectos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trabajos que hablan por nosotros
          </h2>
          <p className="mt-4 text-slate-600">
            Cada solución nace de una necesidad real. Akdushop es uno de nuestros trabajos; hay muchos más.
          </p>
        </Reveal>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-xl border border-brand-200 bg-white p-1 shadow-sm" role="group" aria-label="Vista de proyectos">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={!isList}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                !isList ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'
              }`}
            >
              <IconGrid size={15} />
              Cuadrícula
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-pressed={isList}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                isList ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'
              }`}
            >
              <IconList size={15} />
              Lista
            </button>
          </div>
        </div>

        <div className={`mt-8 ${isList ? 'flex flex-col gap-4' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'}`}>
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <Reveal key={project.title} delay={(index % 3) * 90}>
                <article
                  className={`flex h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                    isList ? 'flex-col md:flex-row' : 'flex-col'
                  } ${project.featured ? 'border-brand-300 ring-2 ring-brand-100' : 'border-brand-100'}`}
                >
                  <div
                    className={`relative flex shrink-0 items-center justify-center bg-gradient-to-br ${project.visual} ${
                      isList ? 'h-32 md:h-auto md:w-48' : 'h-36'
                    }`}
                  >
                    <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:16px_16px]" />
                    <Icon size={52} strokeWidth={1.4} className="relative text-white" />
                    {project.featured && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-700">
                        Proyecto destacado
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{project.category}</span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900">{project.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url ?? '#contacto'}
                      target={project.url ? '_blank' : undefined}
                      rel={project.url ? 'noopener noreferrer' : undefined}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
                    >
                      {project.url ? 'Ver tienda' : 'Consultar este tipo de trabajo'}
                      {project.url ? <IconExternal size={15} /> : <IconArrowUpRight size={15} />}
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Reemplazar estas tarjetas de muestra por proyectos reales cuando estén disponibles. */}
      </div>
    </section>
  )
}
