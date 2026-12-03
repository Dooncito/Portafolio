import { config } from '../data/config.js'

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted">
      <p>© {new Date().getFullYear()} {config.nombre} · {config.ubicacion}</p>
      <p className="mt-1 text-xs">Las marcas mencionadas pertenecen a sus titulares. Este sitio no contiene información confidencial.</p>
    </footer>
  )
}
