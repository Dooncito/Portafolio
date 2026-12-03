# Portafolio · Daniel Rodrigo Hermoza Quispe

Business Intelligence · Data Analytics · Data Engineering

Sitio personal con experiencia, proyectos (con casos de estudio y filtros), habilidades, formación y contacto.

**Tecnologías del sitio:** React, Vite, Tailwind CSS, Framer Motion, Lucide.

## Instalación y ejecución local
Requiere [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run dev       # desarrollo: http://localhost:5173
npm run build     # genera /dist
npm run preview   # revisa la versión final
```

## Estructura
```
public/            CV, favicon y capturas
src/components/    Navbar, Section, ProjectCard, Preview, DataVisual, Links, Pending
src/sections/      Hero, About, Experience, Projects, Skills, Education, Awards, Contact, Footer
src/pages/         CaseStudy (ruta #/proyecto/<id>)
src/data/          config.js, profile.js, projects.js
src/assets/        recursos importados desde el código
```

## Qué editar
- `src/data/config.js`: correo, enlaces, CV y `mostrarPendientes`.
- `src/data/profile.js`: experiencia, habilidades, formación.
- `src/data/projects.js`: proyectos. Capturas en `public/capturas/` y referencia `imagenes: ['./capturas/x.png']`.

## Publicación
**GitHub Pages:** sube el proyecto a un repositorio (rama `main`), en *Settings → Pages → Source* elige **GitHub Actions** y haz push. El flujo está en `.github/workflows/deploy.yml`.

**Vercel:** *Add New → Project*, importa el repositorio. Preset Vite, build `npm run build`, salida `dist`.

**Netlify:** *Add new site → Import*, build `npm run build`, publish `dist`. También puedes arrastrar la carpeta `dist`.

## Paleta y tipografías
| Uso | Color |
|---|---|
| Fondo | `#070B18` |
| Tarjetas | `#0F1630` |
| Bordes | `#222C4F` |
| Texto / secundario | `#E8EDFB` / `#9AA6C8` |
| Azul eléctrico | `#3B82F6` |
| Celeste | `#38BDF8` |
| Violeta | `#A78BFA` |
| Turquesa | `#2DD4BF` |

Títulos en **Manrope**, texto en **Inter** (incluidas localmente).

## Confidencialidad
Los proyectos laborales o aplicados se describen en general. No se publican datos, cifras, nombres de campos, URLs privadas ni archivos corporativos. Toda imagen o dataset de demostración debe ser una recreación y estar rotulada.
