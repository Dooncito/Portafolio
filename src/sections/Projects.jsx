import { useState } from 'react'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects, filtros } from '../data/projects.js'
import { otrosProyectos } from '../data/profile.js'

export default function Projects() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = projects.filter((p) => filtro === 'Todos' || p.filtros.includes(filtro))
  const destacados = lista.filter((p) => p.destacado)
  const resto = lista.filter((p) => !p.destacado)
  const grid = (items) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProjectCard key={p.id} p={p} />)}</div>

  return (
    <Section id="proyectos" titulo="Proyectos destacados" intro="Proyectos personales, aplicados y académicos. Cada tarjeta indica de qué tipo es.">
      <div role="group" aria-label="Filtrar proyectos" className="mb-8 flex flex-wrap gap-2">
        {filtros.map((f) => <button key={f} onClick={() => setFiltro(f)} aria-pressed={filtro === f} className={`btn py-1.5! ${filtro === f ? 'btn-primary' : 'text-muted'}`}>{f}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{lista.length} proyectos</p>
      {destacados.length > 0 && grid(destacados)}
      {resto.length > 0 && <div className={destacados.length ? 'mt-5' : ''}>{grid(resto)}</div>}
      {filtro === 'Todos' && (
        <>
          <h3 className="mt-12 mb-4 text-lg font-bold">Otros proyectos académicos</h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {otrosProyectos.map((o) => <li key={o.nombre} className="card p-4"><p className="text-xs text-sky">{o.fecha}</p><h4 className="font-semibold">{o.nombre}</h4><p className="mt-1 text-sm text-muted">{o.detalle}</p></li>)}
          </ul>
        </>
      )}
    </Section>
  )
}
