import { useState } from 'react'
import { Check, Copy, Send } from 'lucide-react'
import Section from '../components/Section.jsx'
import { BotonCV, BotonExterno } from '../components/Links.jsx'
import { config } from '../data/config.js'

const campo = 'mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2.5'

export default function Contact() {
  const [estado, setEstado] = useState('')

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(config.email)
      setEstado('Correo copiado')
    } catch {
      setEstado('No se pudo copiar; selecciona el correo manualmente')
    }
  }

  // Sin servidor: abre el programa de correo del visitante con el mensaje listo
  const enviar = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const asunto = encodeURIComponent(`Contacto desde el portafolio: ${d.get('nombre')}`)
    const cuerpo = encodeURIComponent(`${d.get('mensaje')}\n\n${d.get('nombre')} (${d.get('correo')})`)
    window.location.href = `mailto:${config.email}?subject=${asunto}&body=${cuerpo}`
  }

  return (
    <Section id="contacto" titulo="Contacto" intro="Busco oportunidades en BI, análisis e ingeniería de datos. Escríbeme.">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-semibold break-all">{config.email}</p>
          <button className="btn mt-3" onClick={copiar}>{estado === 'Correo copiado' ? <Check size={16} /> : <Copy size={16} />}Copiar correo</button>
          <p role="status" className="mt-2 min-h-5 text-sm text-teal">{estado}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <BotonExterno href={config.linkedin}>LinkedIn</BotonExterno>
            <BotonExterno href={config.github}>GitHub</BotonExterno>
            <BotonCV />
          </div>
        </div>
        <form onSubmit={enviar} className="card space-y-4 p-6 text-sm">
          <label className="block">Nombre<input name="nombre" required autoComplete="name" className={campo} /></label>
          <label className="block">Correo<input name="correo" type="email" required autoComplete="email" className={campo} /></label>
          <label className="block">Mensaje<textarea name="mensaje" required rows="4" className={campo} /></label>
          <button className="btn btn-primary" type="submit"><Send size={16} />Abrir en mi correo</button>
        </form>
      </div>
    </Section>
  )
}
