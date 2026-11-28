import { IconSparkMark } from './Icons'
import { EMAIL, navItems, WHATSAPP_CU } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <IconSparkMark size={18} />
              </span>
              <span className="text-base font-bold text-slate-900">
                Dev<span className="text-brand-600">Paradise</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              Desarrollo Android, aplicaciones Windows y automatización de procesos. Radicados en La Habana, Cuba.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Enlaces</p>
            <div className="mt-3 flex flex-col gap-2">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="text-sm text-slate-600 hover:text-brand-700">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Contacto</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <a href={`mailto:${EMAIL}`} className="block break-all hover:text-brand-700">{EMAIL}</a>
              <a href={WHATSAPP_CU} target="_blank" rel="noopener noreferrer" className="block hover:text-brand-700">+53 52946005</a>
              <p>+53 55819421</p>
              <p>La Habana, Cuba</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          © 2026 DevParadise. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
