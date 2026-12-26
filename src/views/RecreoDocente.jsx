import { trackUso } from '../analytics.js'
import { Icon } from '../components.jsx'

// ============================================================
// Recreo docente · aquí viven los juegos
// Son páginas aparte (no tocan la app). Un juego sin `url` sale «Próximamente».
// Para sumar uno: agrégalo a la lista JUEGOS.
// ============================================================

const JUEGOS = [
  { nombre: 'Contra la Neblina', icono: '▶', texto: 'Dos aventuras: el refugio y el barco.', url: '/juego/' },
  { nombre: 'Preguntas y respuestas', icono: '?', texto: 'Un juego de preguntas para aprender.' },
]

const CSS = `
.ma { max-width: 980px; }
.ma-hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 8px; }
.ma-card { display: flex; align-items: flex-start; gap: 14px; text-align: left; text-decoration: none;
  background: linear-gradient(135deg, var(--tec-green-50), #fff); border: 1px solid var(--tec-green-light); border-radius: 14px; padding: 22px;
  color: inherit; font: inherit; cursor: pointer; transition: transform .15s, box-shadow .15s; }
.ma-card:hover:not(.off) { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(11,60,58,.09); }
.ma-card:focus-visible { outline: 2px solid var(--tec-green-mid); outline-offset: 2px; }
.ma-ico { flex: none; width: 46px; height: 46px; border-radius: 10px; background: var(--tec-green); color: #fff;
  display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; }
.ma-body { min-width: 0; flex: 1; }
.ma-card-n { font-size: 16px; font-weight: 600; color: var(--tec-dark); line-height: 1.25; }
.ma-card-t { font-size: 12.5px; line-height: 1.45; color: #6b7a77; margin-top: 3px; }
.ma-go { flex: none; color: #9fb3ae; margin-top: 3px; }
.ma-card.off { cursor: default; background: #fafbfa; border: 1px dashed #d5dedb; }
.ma-card.off .ma-ico { background: #dfe6e4; color: #94a3a0; }
.ma-card.off .ma-card-n { color: #7b8a87; }
.ma-tag { display: inline-block; font-size: 10.5px; font-weight: 600; padding: 2px 8px; border-radius: 99px; background: var(--tec-amber-light); color: var(--tec-amber-dark); margin-top: 8px; }
`

function Tarjeta({ item }) {
  const ico = <div className="ma-ico" aria-hidden="true">{item.icono}</div>
  if (!item.url) {
    return (
      <div className="ma-card off" aria-disabled="true">
        {ico}
        <div className="ma-body">
          <div className="ma-card-n">{item.nombre}</div>
          <div className="ma-card-t">{item.texto}</div>
          <span className="ma-tag">Próximamente</span>
        </div>
      </div>
    )
  }
  return (
    <a className="ma-card" href={item.url} target="_blank" rel="noopener noreferrer"
       onClick={() => trackUso(`Recreo docente · ${item.nombre}`, null, '')}>
      {ico}
      <div className="ma-body">
        <div className="ma-card-n">{item.nombre}</div>
        <div className="ma-card-t">{item.texto}</div>
      </div>
      <span className="ma-go"><Icon.ArrowR size={14} /></span>
    </a>
  )
}

export default function RecreoDocente() {
  return (
    <div className="ma">
      <style>{CSS}</style>
      <div className="page-header">
        <div>
          <h1 className="page-title">Recreo docente</h1>
          <p className="page-subtitle">Un espacio para jugar, aprender y desconectar un rato.</p>
        </div>
      </div>
      <div className="ma-hero">
        {JUEGOS.map((j) => <Tarjeta key={j.nombre} item={j} />)}
      </div>
    </div>
  )
}
