import { IconArrowRight, IconBadge, IconChat, IconCheckCircle, IconHandshake, IconShield, IconSparkMark } from './Icons'
import Reveal from './Reveal'
import { WHATSAPP_CU } from '../data'

const values = [
  { icon: IconShield, label: 'Seriedad' },
  { icon: IconBadge, label: 'Profesionalismo' },
  { icon: IconHandshake, label: 'Servicio excelente' },
]

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50/70 to-white px-5 pb-24 pt-28 text-center md:pb-28 md:pt-36">
      <div className="animate-drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl" />
      <div className="animate-drift pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl [animation-delay:-7s]" />

      <div className="relative mx-auto max-w-4xl">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <IconSparkMark size={15} />
            Más de 7 años en la industria
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Creamos <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">tecnología</span> que tu negocio necesita
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Apps Android con Flutter, aplicaciones de escritorio para Windows y automatización de procesos — como la atención por WhatsApp y las respuestas a consultas de tu negocio — para trabajar más rápido y con menos errores.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-700"
            >
              Ver proyectos
              <IconArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_CU}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-6 py-3.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
            >
              <IconChat size={17} />
              Escríbenos por WhatsApp
            </a>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {values.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                <IconCheckCircle size={16} className="text-brand-600" />
                <Icon size={15} className="text-brand-500" />
                {label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
