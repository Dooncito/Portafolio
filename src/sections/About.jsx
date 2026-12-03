import { BarChart3, Bot, Database, MapPin, RadioTower, Search } from 'lucide-react'
import Section from '../components/Section.jsx'
import { config } from '../data/config.js'
import { sobreMi, objetivo, indicadores } from '../data/profile.js'
import fotoPerfil from '../assets/perfil.jpg'

const iconos = [Search, BarChart3, Bot, Database, RadioTower]

export default function About() {
  return (
    <Section id="sobre-mi" titulo="Sobre mí">
      <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1.15fr_0.95fr] lg:items-start">
        <figure className="mx-auto w-full max-w-[260px] rounded-2xl bg-gradient-to-br from-blue/50 via-violet/40 to-teal/50 p-px shadow-[0_12px_32px_rgb(0_0_0/0.35)] md:mx-0">
          <div className="overflow-hidden rounded-[15px] bg-surface">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              <img
                src={fotoPerfil}
                alt={`Fotografía de ${config.nombre}`}
                className="h-full w-full scale-105 object-cover object-[50%_15%] brightness-[0.95] contrast-[1.03]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/20" aria-hidden="true" />
            </div>
            <figcaption className="flex items-center justify-between gap-2 border-t border-line/80 px-4 py-3 text-xs">
              <span className="font-semibold text-ink">{config.nombreCorto}</span>
              <span className="inline-flex items-center gap-1 text-muted"><MapPin size={12} className="text-teal" aria-hidden="true" />{config.ubicacion}</span>
            </figcaption>
          </div>
        </figure>
        <div className="space-y-4 text-muted">
          <p className="text-ink">{sobreMi}</p>
          <p>{objetivo}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1">
          {indicadores.map((t, i) => {
            const Icono = iconos[i]
            return <li key={t} className="card flex items-center gap-3 p-3.5 text-sm"><Icono size={18} className="shrink-0 text-teal" aria-hidden="true" />{t}</li>
          })}
        </ul>
      </div>
    </Section>
  )
}
