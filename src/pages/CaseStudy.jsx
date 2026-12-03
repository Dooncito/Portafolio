import { useEffect, useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'
import Texto, { esPendiente, visibles } from '../components/Pending.jsx'
import { BotonExterno } from '../components/Links.jsx'
import { config } from '../data/config.js'

const Lista = ({ items }) => <ul className="list-disc space-y-1 pl-5">{visibles(items).map((t) => <li key={t}><Texto>{t}</Texto></li>)}</ul>

// Caso de estudio en un <dialog> nativo: maneja el foco y la tecla Esc
export default function CaseStudy({ p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const flujo = visibles(p.flujo)
  const proceso = visibles(p.proceso)
  const tecnologias = visibles(p.tecnologias)
  const funciones = visibles(p.funciones)
  const desafios = visibles(p.desafios)
  const aprendizajes = visibles(p.aprendizajes)
  const mejoras = visibles(p.mejoras)
  const resultadoVisible = Boolean(p.resultado && (config.mostrarPendientes || !esPendiente(p.resultado)))

  const secciones = [
    ['Resumen', p.resumen],
    ['Contexto', p.contexto],
    ['Problema', p.problema],
    ['Objetivo', p.objetivo],
    ['Solución propuesta', p.solucion],
    flujo.length > 0 && ['Arquitectura o flujo', (
      <ol className="flex flex-wrap items-center gap-2">
        {flujo.map((f, i) => (
          <li key={f} className="flex items-center gap-2">
            <span className="rounded-lg border border-line bg-bg px-3 py-1.5 text-ink"><Texto>{f}</Texto></span>
            {i < flujo.length - 1 && <ArrowRight size={15} className="text-teal" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    )],
    proceso.length > 0 && ['Proceso de desarrollo', <Lista items={proceso} />],
    (tecnologias.length > 0 || funciones.length > 0) && (
      tecnologias.length > 0
        ? ['Tecnologías', (
            <>
              <ul className="flex flex-wrap gap-2">{tecnologias.map((t) => <li key={t} className="chip"><Texto>{t}</Texto></li>)}</ul>
              {funciones.length > 0 && (
                <>
                  <h4 className="mt-4 mb-2 font-semibold text-ink">Principales funcionalidades</h4>
                  <Lista items={funciones} />
                </>
              )}
            </>
          )]
        : ['Principales funcionalidades', <Lista items={funciones} />]
    ),
    desafios.length > 0 && ['Principales desafíos', <Lista items={desafios} />],
    (resultadoVisible || p.kpis) && ['Resultado', (
      <>
        {resultadoVisible && <p><Texto>{p.resultado}</Texto></p>}
        {p.kpis && (
          <>
            <p className={`${resultadoVisible ? 'mt-4 ' : ''}text-xs text-violet`}>Valores calculados sobre datos sintéticos</p>
            <dl className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {p.kpis.map(([v, l]) => <div key={l} className="card p-3"><dt className="text-xs">{l}</dt><dd className="text-xl font-bold text-teal">{v}</dd></div>)}
            </dl>
          </>
        )}
      </>
    )],
    aprendizajes.length > 0 && ['Aprendizajes', <Lista items={aprendizajes} />],
    mejoras.length > 0 && ['Mejoras futuras', <Lista items={mejoras} />],
    p.imagenes.length > 0 && ['Galería de imágenes', (
      <div className="grid gap-3 sm:grid-cols-2">
        {p.imagenes.map((src, i) => <img key={src} src={src} alt={`${p.nombre}, imagen ${i + 1}`} className="rounded-lg border border-line" />)}
      </div>
    )],
    (p.codigo || p.demo) && ['Repositorio o demo', (
      <div className="flex flex-wrap gap-2">
        {p.codigo && <BotonExterno href={p.codigo}>Ver código</BotonExterno>}
        {p.demo && <BotonExterno href={p.demo}>Ver demo</BotonExterno>}
      </div>
    )],
  ].filter(Boolean)

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="caso-titulo" className="m-auto max-h-[92vh] w-[min(94vw,52rem)] max-w-none rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/75">
      <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-surface px-6 py-4">
        <div>
          <p className="text-xs text-teal">{p.etiqueta}</p>
          <h2 id="caso-titulo" className="text-xl font-extrabold">{p.nombre}</h2>
        </div>
        <button className="btn p-2!" onClick={() => ref.current.close()} aria-label="Cerrar caso"><X size={18} /></button>
      </div>
      <div className="space-y-7 px-6 py-6 text-sm text-muted">
        {p.aviso && <p className="rounded-lg border border-violet/50 bg-violet/10 p-3 text-ink">{p.aviso}</p>}
        {p.confidencial && <p className="rounded-lg border border-teal/50 bg-teal/10 p-3 text-ink">Descripción a nivel general. No incluye datos ni archivos corporativos; cualquier dataset de demostración será una recreación y se indicará como tal.</p>}
        {secciones.map(([titulo, contenido], i) => (
          <section key={titulo}>
            <h3 className="mb-2 text-base font-bold text-ink"><span className="mr-2 text-sky">{i + 1}.</span>{titulo}</h3>
            {typeof contenido === 'string' ? <p><Texto>{contenido}</Texto></p> : contenido}
          </section>
        ))}
      </div>
    </dialog>
  )
}
