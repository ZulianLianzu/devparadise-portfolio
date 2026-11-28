import { useState, type FormEvent } from 'react'
import { IconChat, IconCheckCircle, IconMail, IconPin, IconSend } from './Icons'
import Reveal from './Reveal'
import { EMAIL, WHATSAPP_CU, WHATSAPP_ALT } from '../data'

const fieldClass =
  'mt-2 w-full rounded-2xl border border-brand-200 bg-brand-50/40 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-brand-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100'

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const asunto = `Consulta desde la web — ${form.nombre.trim()}`
    const cuerpo = `Nombre: ${form.nombre.trim()}\nEmail: ${form.email.trim()}\n\n${form.mensaje.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
    setEnviado(true)
  }

  return (
    <section id="contacto" className="scroll-mt-20 bg-slate-50/80 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Contacto</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Cuéntanos qué necesitas
          </h2>
          <p className="mt-4 text-slate-600">
            Respondemos con seriedad y en poco tiempo. Elige el canal que prefieras.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={`mailto:${EMAIL}`} className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-colors hover:border-brand-300">
                <IconMail size={22} className="text-brand-600" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
                <p className="mt-1 break-all text-sm font-medium text-slate-800">{EMAIL}</p>
              </a>
              <a href={WHATSAPP_CU} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-colors hover:border-brand-300">
                <IconChat size={22} className="text-brand-600" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp Cuba</p>
                <p className="mt-1 text-sm font-medium text-slate-800">+53 52946005</p>
              </a>
              <a href={WHATSAPP_ALT} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-colors hover:border-brand-300">
                <IconChat size={22} className="text-brand-600" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp alterno</p>
                <p className="mt-1 text-sm font-medium text-slate-800">+53 55819421</p>
              </a>
              <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <IconPin size={22} className="text-brand-600" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Radicamos en</p>
                <p className="mt-1 text-sm font-medium text-slate-800">La Habana, Cuba</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
              <h3 className="text-lg font-bold text-slate-900">Envíanos un mensaje</h3>
              <p className="mt-1 text-sm text-slate-600">Se abrirá tu app de correo con el mensaje listo.</p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">Nombre</label>
                  <input id="nombre" type="text" required value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} placeholder="Tu nombre" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                  <input id="email" type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="tu@correo.com" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-slate-700">Mensaje</label>
                  <textarea id="mensaje" required rows={4} value={form.mensaje} onChange={(event) => setForm({ ...form, mensaje: event.target.value })} placeholder="Cuéntanos qué necesitas..." className={`${fieldClass} resize-none`} />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-card active:scale-[0.99]"
              >
                <IconSend size={17} />
                Enviar mensaje
              </button>

              {/* Para un formulario real, conectar Formspree aquí y quitar el mailto. */}
              {enviado && (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">
                  <IconCheckCircle size={17} className="mt-0.5 shrink-0" />
                  Tu app de correo se abrirá con el mensaje listo. También puedes escribirnos por WhatsApp.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
