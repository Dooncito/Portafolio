import { Award } from 'lucide-react'
import Section from '../components/Section.jsx'
import Texto, { esPendiente } from '../components/Pending.jsx'
import { config } from '../data/config.js'
import { reconocimiento as r } from '../data/profile.js'

export default function Awards() {
  const mostrarAnio = Boolean(r.anio && (config.mostrarPendientes || !esPendiente(r.anio)))

  return (
    <Section id="reconocimientos" titulo="Reconocimientos">
      <article className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
        <Award size={40} className="shrink-0 text-teal" aria-hidden="true" />
        <div className="flex-1">
          <h3 className="text-lg font-bold">{r.titulo}</h3>
          <p className="text-muted">{r.detalle}</p>
          {mostrarAnio && <p className="text-sm"><Texto>{r.anio}</Texto></p>}
        </div>
        <a className="btn" href="#/proyecto/cacao">Ver proyecto</a>
      </article>
    </Section>
  )
}
