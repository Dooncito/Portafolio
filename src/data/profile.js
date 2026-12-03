export const sobreMi =
  'Soy estudiante de Ingeniería Informática con experiencia en Inteligencia de Mercado dentro del sector telecomunicaciones. Automatizo procesos, consolido información y desarrollo soluciones de Business Intelligence con Power BI, Power Query, Python, SQL y DuckDB. Me interesa entender el recorrido completo de los datos: desde su extracción y transformación hasta su visualización y uso para decidir.'

export const objetivo =
  'Quiero seguir creciendo en Business Intelligence e Ingeniería de Datos, primero como analista junior y luego como semi senior, en sectores como telecomunicaciones, banca, tecnología o consultoría.'

export const indicadores = [
  'Experiencia en Inteligencia de Mercado',
  'Orientación a Business Intelligence',
  'Automatización de procesos',
  'Desarrollo de soluciones de datos',
  'Información del sector telecomunicaciones',
]

export const experiencia = {
  empresa: 'Claro Perú',
  puesto: 'Practicante preprofesional de Inteligencia de Mercado',
  periodo: 'Septiembre 2025 – Actualidad',
  descripcion:
    'Participo en la recopilación, transformación y análisis de información comercial y de mercado de telecomunicaciones, y en reportes, benchmarks, automatizaciones y dashboards sobre operadores, servicios, cobertura, portabilidad y oferta comercial.',
  responsabilidades: [
    'Consolidación de información de archivos Excel, CSV y fuentes públicas.',
    'Automatización de tareas repetitivas con Power Query y Python.',
    'Desarrollo y actualización de dashboards en Power BI.',
    'Benchmarks de operadores de telecomunicaciones.',
    'Análisis de indicadores mensuales, trimestrales y anuales.',
    'Seguimiento de operadores como Claro, Movistar, Entel, Bitel, WIN, WOW y DirecTV.',
    'Limpieza, transformación y modelamiento de datos.',
    'Creación de tablas de hechos y dimensiones.',
    'Presentaciones ejecutivas y reportes para comunicar hallazgos.',
  ],
  metrica: '',
}

export const voluntariado = {
  nombre: 'Voluntariado CONCYTEC',
  periodo: 'Septiembre 2023',
  detalle: 'Apoyo en la organización de estudiantes y seguimiento de su progreso académico y conductual.',
}

// Niveles: 'frecuente' | 'practica' | 'academico'. Revisa que cada uno refleje tu caso.
const f = (n) => [n, 'frecuente']
const p = (n) => [n, 'practica']
const a = (n) => [n, 'academico']

export const habilidades = [
  { grupo: 'Business Intelligence', items: [f('Power BI'), f('Power Query'), f('DAX'), f('Excel'), f('Modelamiento dimensional'), f('Dashboards'), p('Power BI Service'), p('Storytelling con datos'), p('VBA'), a('Qlik Sense (básico)')] },
  { grupo: 'Data Engineering', items: [f('Python'), f('Pandas'), f('SQL'), f('ETL'), f('Automatización'), p('DuckDB'), p('SQLite'), p('JSON'), p('Parquet'), p('Calidad de datos')] },
  { grupo: 'Extracción de datos', items: [p('Web scraping'), p('Requests'), p('APIs'), p('HTTP'), p('JSON'), p('Reportes públicos de Power BI')] },
  { grupo: 'Bases de datos', items: [f('SQL'), p('DuckDB'), p('SQLite'), a('PL/SQL'), a('Oracle'), a('Vistas'), a('Procedimientos almacenados'), a('Índices'), a('Particionamiento')] },
  { grupo: 'Cloud y otras tecnologías', items: [p('Git'), p('GitHub'), a('Cloud Computing'), a('Big Data'), a('Cisco Packet Tracer'), a('Redes y subnetting'), a('R (básico)')] },
]

export const blandas = ['Pensamiento analítico', 'Resolución de problemas', 'Aprendizaje rápido', 'Organización', 'Comunicación de hallazgos', 'Documentación técnica', 'Trabajo en equipo', 'Orientación a resultados']

export const formacion = {
  carrera: 'Ingeniería Informática',
  universidad: 'Universidad Peruana Cayetano Heredia',
  periodo: 'Marzo 2022 – Diciembre 2026',
}

export const certificaciones = [
  'SAFe® Scrum Master (SSM) · 2025',
  'Python for Data Analysis: Pandas & NumPy',
  'Ciencia de Datos 1: Exploratory Data Analysis',
  'Cómo usar funciones, métodos y bucles en Python desde cero',
  'R para principiantes: Introducción a R y RStudio',
]
export const idiomas = 'Inglés intermedio'

export const intereses = ['Microsoft Power BI Data Analyst (PL-300)', 'Ingeniería de datos', 'Cloud Computing', 'SQL avanzado', 'Arquitecturas de datos', 'Automatización de procesos']

export const reconocimiento = {
  titulo: 'Medalla de plata · Premios Kiwi',
  detalle: 'Por un proyecto de monitoreo en tiempo real de una planta de cacao.',
  anio: '',
}

export const otrosProyectos = [
  { nombre: 'Interacción del Tamoxifeno con el receptor de estrógeno alfa', fecha: 'Mayo 2024', detalle: 'Análisis con docking molecular, usando controles positivos y negativos.' },
  { nombre: 'Detección de retinopatía diabética', fecha: 'Marzo 2024', detalle: 'Proyecto de detección mediante Machine Learning.' },
  { nombre: 'Detección de CO, CO₂ y partículas PM2.5', fecha: 'Enero 2024', detalle: 'Investigación en Huancavelica sobre el uso de combustibles para cocinar y comunicación de los datos a las entidades.' },
]
