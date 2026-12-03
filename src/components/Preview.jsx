// Placeholder local (no es una captura real). Muestra el flujo del proyecto de forma esquemática.
export default function Preview({ p }) {
  return (
    <div className="grid-bg flex h-28 items-center justify-center gap-1.5 border-b border-line px-4" aria-hidden="true">
      {p.flujo.slice(0, 5).map((_, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className={`size-7 rounded-lg border ${['border-sky bg-sky/15', 'border-violet bg-violet/15', 'border-teal bg-teal/15', 'border-blue bg-blue/15'][i % 4]}`} />
          {i < Math.min(p.flujo.length, 5) - 1 && <span className="h-px w-4 bg-line" />}
        </div>
      ))}
    </div>
  )
}
