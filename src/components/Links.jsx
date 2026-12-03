import { Download, ExternalLink } from 'lucide-react'
import { config } from '../data/config.js'

export function BotonExterno({ href, children }) {
  if (href) return <a className="btn" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={15} /></a>
  if (!config.mostrarPendientes) return null
  return <button className="btn cursor-not-allowed! border-dashed! text-muted" disabled title="Agrega el enlace en src/data/config.js">{children} (por agregar)</button>
}

export const BotonCV = () => config.cv ? <a className="btn" href={config.cv} download><Download size={16} />Descargar CV</a> : null
