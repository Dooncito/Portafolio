// Composición original: fuentes -> ETL -> base de datos -> dashboard (valores ilustrativos, sin datos reales)
const Caja = ({ x, y, w, h, color, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12" fill="#0f1630" stroke={color} strokeOpacity=".6" />
    {children}
  </g>
)
const T = (props) => <text fill="#9aa6c8" fontSize="12" fontFamily="monospace" {...props} />

export default function DataVisual() {
  return (
    <svg viewBox="0 0 440 400" role="img" aria-label="Ilustración de un flujo de datos: archivos, proceso ETL en Python, base de datos y dashboard" className="w-full max-w-md">
      <g fill="none" stroke="#38bdf8" strokeWidth="2" className="flow">
        <path d="M130 55 H165" /><path d="M300 80 C350 80 350 100 350 135" /><path d="M290 180 H220 V230" />
      </g>
      <Caja x={15} y={20} w={115} h={90} color="#38bdf8">
        <T x="30" y="45">ventas.xlsx</T><T x="30" y="68">datos.csv</T><T x="30" y="91">config.json</T>
      </Caja>
      <Caja x={165} y={15} w={135} h={110} color="#a78bfa">
        <T x="180" y="40" fill="#a78bfa">etl.py</T><T x="180" y="62">extract()</T><T x="180" y="82">transform()</T><T x="180" y="102">load()</T>
      </Caja>
      <g fill="#0f1630" stroke="#2dd4bf" strokeWidth="1.5">
        <path d="M290 145 v58 c0 24 120 24 120 0 v-58" /><ellipse cx="350" cy="145" rx="60" ry="16" />
        <path d="M290 174 c0 22 120 22 120 0" fill="none" />
      </g>
      <T x="325" y="204" fill="#2dd4bf">DuckDB</T>
      <Caja x={35} y={230} w={370} h={150} color="#3b82f6">
        <T x="55" y="256" fill="#e8edfb">Dashboard</T>
        {[40, 62, 50, 78, 66, 92].map((h, i) => <rect key={i} x={55 + i * 27} y={362 - h} width="17" height={h} rx="3" fill={i % 2 ? '#38bdf8' : '#3b82f6'} />)}
        <polyline points="235,345 262,320 289,328 316,295 343,305 380,270" fill="none" stroke="#2dd4bf" strokeWidth="3" />
      </Caja>
    </svg>
  )
}
