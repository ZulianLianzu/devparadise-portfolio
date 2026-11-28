import { useEffect, useState } from 'react'
import { IconArrowUp, IconChat } from './Icons'
import { WHATSAPP_CU, WHATSAPP_ALT } from '../data'

type FloatingActionsProps = {
  mono?: boolean
}

// Botón flotante expandible (inspirado en el Expandable FAB / Fan Floating Menu).
export default function FloatingActions({ mono = false }: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-[filter] duration-300 ${mono ? 'grayscale' : ''}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-700 shadow-card transition-colors hover:bg-brand-50"
          aria-label="Volver arriba"
        >
          <IconArrowUp size={19} />
        </button>
      )}

      <div className="flex flex-col items-end gap-2" aria-hidden={!open}>
        <a
          href={WHATSAPP_ALT}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          className={`flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-xs font-semibold text-brand-700 shadow-card transition-all duration-300 hover:bg-brand-50 ${
            open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-3 scale-95 opacity-0'
          }`}
        >
          Alterno · +53 55819421
        </a>
        <a
          href={WHATSAPP_CU}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          className={`flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-xs font-semibold text-brand-700 shadow-card transition-all duration-300 hover:bg-brand-50 ${
            open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-3 scale-95 opacity-0'
          }`}
        >
          Cuba · +53 52946005
        </a>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Cerrar opciones de WhatsApp' : 'Abrir opciones de WhatsApp'}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-float transition-colors hover:bg-brand-700"
      >
        <IconChat size={24} className={`transition-transform duration-300 ${open ? 'rotate-90' : ''}`} />
      </button>
    </div>
  )
}
