import { config } from '../data/config.js'

export const esPendiente = (t) => typeof t === 'string' && t.startsWith('[')
export const visibles = (lista) => lista.filter((t) => config.mostrarPendientes || !esPendiente(t))

// Resalta los textos por completar, o los oculta según config.mostrarPendientes
export default function Texto({ children }) {
  if (!esPendiente(children)) return children
  if (!config.mostrarPendientes) return null
  return <span className="rounded border border-dashed border-violet/60 px-1.5 text-violet">{children}</span>
}
