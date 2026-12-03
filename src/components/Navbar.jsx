import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { config } from '../data/config.js'

const links = [['inicio', 'Inicio'], ['sobre-mi', 'Sobre mí'], ['experiencia', 'Experiencia'], ['proyectos', 'Proyectos'], ['habilidades', 'Habilidades'], ['formacion', 'Formación'], ['reconocimientos', 'Reconocimientos'], ['contacto', 'Contacto']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#inicio" className="font-display font-extrabold">{config.nombreCorto}<span className="text-teal">.</span></a>
        <button className="btn p-2! lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-bg p-4 lg:static lg:flex lg:flex-row lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded px-2.5 py-1.5 text-sm text-muted hover:text-ink">{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
