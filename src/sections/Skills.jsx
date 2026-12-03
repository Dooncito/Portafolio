import Section from '../components/Section.jsx'
import { habilidades, blandas } from '../data/profile.js'

const niveles = {
  frecuente: ['Uso frecuente', 'border-teal! text-teal!'],
  practica: ['Experiencia práctica', 'border-sky! text-sky!'],
  academico: ['Conocimiento académico', 'border-violet! text-violet! border-dashed!'],
}

export default function Skills() {
  return (
    <Section id="habilidades" titulo="Tecnologías y habilidades">
      <ul className="mb-6 flex flex-wrap gap-2" aria-label="Leyenda de niveles">
        {Object.values(niveles).map(([n, c]) => <li key={n} className={`chip ${c}`}>{n}</li>)}
      </ul>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {habilidades.map((g) => (
          <div key={g.grupo} className="card p-5">
            <h3 className="mb-3 font-bold">{g.grupo}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(([n, k]) => <li key={n} className={`chip ${niveles[k][1]}`}>{n}<span className="sr-only">: {niveles[k][0]}</span></li>)}
            </ul>
          </div>
        ))}
        <div className="card p-5">
          <h3 className="mb-3 font-bold">Habilidades profesionales</h3>
          <ul className="flex flex-wrap gap-2">{blandas.map((b) => <li key={b} className="chip">{b}</li>)}</ul>
        </div>
      </div>
    </Section>
  )
}
