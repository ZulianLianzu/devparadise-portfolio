import { useState } from 'react'
import { IconChat, IconClose, IconContrast, IconMenu, IconSparkMark } from './Icons'
import { navItems, WHATSAPP_CU } from '../data'

type HeaderProps = {
  active: string
  mono: boolean
  onToggleMono: () => void
}

export default function Header({ active, mono, onToggleMono }: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="DevParadise, ir al inicio">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-card">
            <IconSparkMark size={20} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Dev<span className="text-brand-600">Paradise</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-brand-50/70 hover:text-brand-700'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {/* Segmented Button (inspirado en Flutter Component Library) */}
          <div className="inline-flex items-center gap-0.5 rounded-xl border border-brand-200 bg-white p-1" role="group" aria-label="Modo de color">
            <button
              type="button"
              onClick={() => mono && onToggleMono()}
              aria-pressed={!mono}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                !mono ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'
              }`}
            >
              Color
            </button>
            <button
              type="button"
              onClick={() => !mono && onToggleMono()}
              aria-pressed={mono}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mono ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'
              }`}
            >
              B&N
            </button>
          </div>
          <a
            href={WHATSAPP_CU}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-700"
          >
            <IconChat size={17} />
            Hablemos
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-200 text-brand-700 transition-colors hover:bg-brand-50 md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-brand-100 bg-white px-5 pb-5 pt-3 shadow-lg md:hidden" aria-label="Navegación móvil">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  active === item.id ? 'bg-brand-50 text-brand-700' : 'text-slate-600'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onToggleMono}
              aria-pressed={mono}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm font-semibold text-brand-700"
            >
              <IconContrast size={17} />
              {mono ? 'Activar color' : 'Blanco y negro'}
            </button>
            <a
              href={WHATSAPP_CU}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <IconChat size={17} />
              Hablemos por WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
