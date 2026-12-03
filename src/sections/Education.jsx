import { GraduationCap } from 'lucide-react'
import Section from '../components/Section.jsx'
import { formacion as f, certificaciones, intereses, idiomas } from '../data/profile.js'

export default function Education() {
  return (
    <Section id="formacion" titulo="Formación académica">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="card p-5">
          <GraduationCap className="text-sky" aria-hidden="true" />
          <h3 className="mt-3 font-bold">{f.carrera}</h3>
          <p className="text-sm text-muted">{f.universidad}</p>
          <p className="mt-1 text-xs text-sky">{f.periodo}</p>
          <p className="mt-3 text-sm">{idiomas}</p>
        </div>
        <div className="card p-5">
          <h3 className="mb-3 font-bold">Certificaciones y cursos</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted">{certificaciones.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div className="card p-5">
          <h3 className="font-bold">Objetivos de formación</h3>
          <p className="mb-3 text-xs text-violet">Aún en camino, no obtenidos</p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted">{intereses.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </Section>
  )
}
