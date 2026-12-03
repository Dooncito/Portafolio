import { Check } from 'lucide-react'
import Section from '../components/Section.jsx'
import Texto from '../components/Pending.jsx'
import { experiencia as e, voluntariado as v } from '../data/profile.js'
import { config } from '../data/config.js'

export default function Experience() {
  return (
    <Section id="experiencia" titulo="Experiencia profesional">
      <article className="card border-l-4! border-l-blue! p-6 md:p-8">
        <p className="text-sm text-sky">{e.periodo} · {config.ubicacion}</p>
        <h3 className="mt-1 text-xl font-bold">{e.puesto}</h3>
        <p className="font-semibold text-teal">{e.empresa}</p>
        <p className="mt-4 max-w-3xl text-muted">{e.descripcion}</p>
        <ul className="mt-5 grid gap-2.5 text-sm md:grid-cols-2">
          {e.responsabilidades.map((r) => <li key={r} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />{r}</li>)}
        </ul>
        {config.mostrarPendientes && e.metrica && <p className="mt-5 text-sm">Impacto: <Texto>{e.metrica}</Texto></p>}
      </article>
      <article className="card mt-4 p-5">
        <p className="text-xs text-sky">{v.periodo}</p>
        <h3 className="font-bold">{v.nombre}</h3>
        <p className="text-sm text-muted">{v.detalle}</p>
      </article>
    </Section>
  )
}
