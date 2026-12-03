import { motion } from 'framer-motion'

export default function Section({ id, titulo, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
        <h2 id={`${id}-titulo`} className="text-2xl font-extrabold md:text-3xl">{titulo}</h2>
        <div className="mt-3 h-1 w-12 rounded bg-gradient-to-r from-blue via-violet to-teal" />
        {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </motion.div>
    </section>
  )
}
