import { IconChat, IconMail, IconPin, IconSparkMark } from './Icons'
import Reveal from './Reveal'
import { EMAIL, WHATSAPP_CU, WHATSAPP_ALT } from '../data'

export default function About() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Nosotros</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tecnología con compromiso, desde La Habana
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Con más de 7 años en la industria, DevParadise es un estudio de desarrollo y soluciones informáticas radicado en La Habana, Cuba. Trabajamos con seriedad, profesionalismo y servicio excelente, combinando Android con Flutter, aplicaciones Windows y automatización para que tu negocio responda más rápido y opere con menos fricción.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Atendemos en Cuba y México. No vendemos plantillas: entendemos tu operación y construimos lo que realmente necesitas.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {['Seriedad', 'Profesionalismo', 'Servicio excelente'].map((label) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-sm font-medium text-brand-700">
                <IconSparkMark size={14} />
                {label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 shadow-card">
            <div className="absolute -right-4 -top-4 flex h-24 w-24 items-center justify-center rounded-full bg-brand-600 text-3xl font-bold text-white shadow-float">
              +7
            </div>
            <p className="pr-20 text-sm font-semibold uppercase tracking-wide text-brand-700">Años de experiencia</p>
            <h3 className="mt-6 text-2xl font-bold text-slate-900">DevParadise</h3>
            <p className="mt-1 text-sm text-slate-600">Desarrollo y soluciones informáticas</p>

            <div className="mt-7 space-y-4">
              <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm transition-colors hover:bg-brand-50/60">
                <IconMail size={19} className="mt-0.5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</span>
                  <span className="text-sm font-medium text-slate-800">{EMAIL}</span>
                </span>
              </a>
              <a href={WHATSAPP_CU} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm transition-colors hover:bg-brand-50/60">
                <IconChat size={19} className="mt-0.5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp Cuba</span>
                  <span className="text-sm font-medium text-slate-800">+53 52946005</span>
                </span>
              </a>
              <a href={WHATSAPP_ALT} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm transition-colors hover:bg-brand-50/60">
                <IconChat size={19} className="mt-0.5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp alterno</span>
                  <span className="text-sm font-medium text-slate-800">+53 55819421</span>
                </span>
              </a>
              <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm">
                <IconPin size={19} className="mt-0.5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Ubicación</span>
                  <span className="text-sm font-medium text-slate-800">La Habana, Cuba</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
