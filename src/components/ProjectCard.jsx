import { motion } from 'framer-motion'
import Preview from './Preview.jsx'
import Texto, { visibles } from './Pending.jsx'
import { BotonExterno } from './Links.jsx'

export default function ProjectCard({ p }) {
  return (
    <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} className="card flex flex-col overflow-hidden">
      {p.imagenes[0] ? <img src={p.imagenes[0]} alt={`Vista de ${p.nombre}`} className="h-28 w-full object-cover" loading="lazy" /> : <Preview p={p} />}
      <div className="flex flex-1 flex-col p-5">
        <p className={`text-xs font-semibold ${p.tipo === 'Académico' ? 'text-violet' : 'text-teal'}`}>{p.etiqueta}</p>
        <h3 className="mt-1.5 text-lg font-bold">{p.nombre}</h3>
        <p className="mt-1 text-xs text-sky">{p.categoria}</p>
        <p className="mt-3 text-sm text-muted">{p.resumen}</p>
        {p.aviso && <p className="mt-3 border-l-2 border-violet pl-3 text-xs text-muted">{p.aviso}</p>}
        {visibles(p.tecnologias).length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {visibles(p.tecnologias).slice(0, 5).map((t) => <li key={t} className="chip"><Texto>{t}</Texto></li>)}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a className="btn btn-primary" href={`#/proyecto/${p.id}`} aria-label={`Ver caso: ${p.nombre}`}>Ver caso</a>
          {p.codigo && <BotonExterno href={p.codigo}>Ver código</BotonExterno>}
        </div>
      </div>
    </motion.article>
  )
}
