import { useState, useMemo } from 'react'
import { Icon, markdownToHtml } from '../components.jsx'
import { copyToClipboard, exportToWord, printContent } from '../export.js'
import { trackUso } from '../analytics.js'
import { getSemestreActivo } from '../calendarios.js'
import { formatFechaCorta } from '../storage.js'
import {
  SEDIS, REGLAS, ACTIVIDADES, FASES, PREGUNTAS_CIERRE, AUTOEVALUACION,
  RESCATE, RECORDATORIO_PASO, NOTA_NOMBRE, FORMATOS, armarSesion,
} from '../sediData.js'

// ============================================================
// SEDI · Semana de Desarrollo Integral
// Herramienta para docentes que imparten SEDI. No usa IA y no guarda nada
// de estudiantes. Contenido: documento «SEDI en Aula CLARA» (dic 2026);
// las actividades son propuestas aún sin probar con grupos.
// Propuesta de autoría: Gabriela Martínez Bello, desarrollada con Claude (Anthropic).
// ============================================================

const TABS = [
  { id: 'sesion', label: 'Mi sesión' },
  { id: 'banco', label: 'Banco de actividades' },
  { id: 'auto', label: 'Autoevaluación' },
]

const card = { background: '#fff', border: '1px solid #e3ebe8', borderRadius: 14, padding: '18px 20px', marginBottom: 16 }
const h = { fontSize: 14.5, fontWeight: 600, color: 'var(--tec-dark)', margin: '0 0 10px' }
const muted = { fontSize: 12.5, color: '#5b6b68' }

function semanaSedi() {
  const sem = getSemestreActivo()
  const mod = sem?.modulos?.find((m) => m.semanaSedi)
  if (!mod) return null
  return { sem, s: mod.semanaSedi, limite: mod.limiteCapturaSedi }
}

function horas(min) { return min % 60 === 0 ? `${min / 60} h` : `${min} min` }

function sesionAMarkdown(res) {
  const { sedi, sesiones, total } = res
  const L = []
  L.push(`## SEDI ${sedi.rom} · ${sedi.tema} · ${horas(total)} en ${sesiones.length} sesiones`)
  L.push('')
  L.push(`**Pregunta de apertura:** ${sedi.apertura}`)
  L.push(`**Producto del estudiante:** ${sedi.producto} (se empieza en la sesión 1 y se termina en la última)`)
  L.push('')
  L.push('**Reglas:** Canvas es apoyo, no guion · la mitad de la sesión la hacen los estudiantes · cada quien se lleva algo propio · compartir es voluntario («paso» vale) · se cierra con «¿para qué me sirve esto?».')
  L.push('')
  sesiones.forEach((ses) => {
    L.push(`## Sesión ${ses.n} · ${horas(ses.minutos)}`)
    L.push(`**Subtema(s) en Canvas:** ${ses.subtema || '[Subtema de Canvas]'}`)
    L.push('')
    const tx = ((res.textos || [])[ses.n - 1] || '').trim()
    if (tx) {
      L.push('**Lo que dice Canvas para esta sesión:**')
      tx.split('\n').forEach((l) => L.push(l.trim() ? `> ${l}` : '>'))
      L.push('')
    }
    ses.bloques.forEach((b) => {
      L.push(`### ${b.nombre} (${b.minutos} min)`)
      L.push(`- **Docente:** ${b.docente}`)
      L.push(`- **Estudiante:** ${b.estudiante}`)
      if (b.continua) L.push(`- **Actividad:** retoma y termina el producto de la sesión anterior: ${sedi.producto}.`)
      b.actividades.forEach((a) => L.push(`- **Actividad sugerida (${a.id}, ~${a.min} min):** ${a.nombre}. ${a.como}`))
      L.push(`- **Si nadie participa:** ${b.planB}`)
      L.push('')
    })
  })
  L.push('**Preguntas de cierre (elige una):**')
  PREGUNTAS_CIERRE.forEach((q) => L.push(`- ${q}`))
  if (sedi.cuidado) { L.push(''); L.push(`**Cuidado:** ${sedi.cuidado}`) }
  L.push('')
  L.push(`**Recuerda:** ${RECORDATORIO_PASO}`)
  return L.join('\n')
}

function aTextoPlano(md) {
  return md.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').replace(/^> ?/gm, '')
}

function Rescate({ onClose }) {
  return (
    <div style={{ ...card, background: '#FFF6E0', borderColor: 'var(--tec-amber)' }} role="region" aria-label="Nadie participa">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <div style={{ ...h, marginBottom: 2 }}>Nadie participa: respira, es muy común en SEDI</div>
          <div style={{ ...muted, marginBottom: 12 }}>{RECORDATORIO_PASO} Elige una idea de dos minutos:</div>
        </div>
        <button className="back-btn" onClick={onClose}>Cerrar</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 12 }}>
        {RESCATE.map((r) => (
          <div key={r.titulo} style={{ background: '#fff', borderRadius: 10, padding: '12px 14px', border: '1px solid #f0e2bd' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--tec-dark)' }}>{r.titulo} <span style={{ fontWeight: 500, color: '#8a7a4a', fontSize: 11 }}>· {r.ref}</span></div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, color: '#4a5a57', marginTop: 4 }}>{r.texto}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Sesion({ onRescate }) {
  const [sediN, setSediN] = useState(2)
  const [formato, setFormato] = useState(FORMATOS[0].id)
  const [subtemas, setSubtemas] = useState(['', ''])
  const [textos, setTextos] = useState(['', ''])
  const [res, setRes] = useState(null)
  const [copiado, setCopiado] = useState(false)
  const fechas = useMemo(semanaSedi, [])

  const sedi = SEDIS.find((x) => x.n === Number(sediN))
  const fmt = FORMATOS.find((f) => f.id === formato)

  function armar() {
    setRes({ ...armarSesion(sedi, formato, subtemas), textos: [...textos] })
    trackUso(`SEDI · Sesión ${sedi.rom}`, null, '')
  }
  const md = res ? sesionAMarkdown(res) : ''

  return (
    <>
      {fechas && (
        <div style={{ ...card, background: 'var(--tec-green-50)', borderColor: 'var(--tec-green-light)', display: 'flex', gap: 14, alignItems: 'center' }}>
          <Icon.Calendar size={20} />
          <div style={{ fontSize: 13 }}>
            <b>Tu Semana SEDI ({fechas.sem.label}):</b> del {formatFechaCorta(fechas.s.inicio)} al {formatFechaCorta(fechas.s.fin)}
            {fechas.limite && <span style={{ color: '#5b6b68' }}> · Límite de captura en Banner: {formatFechaCorta(fechas.limite.fecha)}</span>}
          </div>
        </div>
      )}

      <div style={card}>
        <div style={h}>Las cinco reglas de una SEDI</div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7, color: '#3a4a47' }}>
          {REGLAS.map((r) => <li key={r[0]}><b>{r[0]}</b> {r[1]}</li>)}
        </ol>
      </div>

      <div style={card}>
        <div style={h}>Arma tu SEDI (5 horas por materia)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14 }}>
          <div className="field">
            <div className="field-label">¿Qué SEDI te tocó?</div>
            <select value={sediN} onChange={(e) => { setSediN(e.target.value); setRes(null) }}>
              {SEDIS.map((s) => <option key={s.n} value={s.n}>{s.rom} · {s.tema}</option>)}
            </select>
          </div>
          <div className="field">
            <div className="field-label">¿Cómo la vas a impartir?</div>
            <select value={formato} onChange={(e) => { setFormato(e.target.value); setRes(null) }}>
              {FORMATOS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14 }}>
          {fmt.mins.map((m, i) => (
            <div className="field" key={i}>
              <div className="field-label">Tema(s) de Canvas · sesión {i + 1} ({horas(m)})</div>
              <input value={subtemas[i] || ''} placeholder="Escríbelo como aparece en Canvas; puedes juntar temas"
                onChange={(e) => { const n = [...subtemas]; n[i] = e.target.value; setSubtemas(n) }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {(sedi.temas || []).map((t, k) => (
                  <button key={k} type="button" title={t}
                    style={{ fontSize: 11, border: '1px solid var(--tec-green-light)', background: '#fff', color: 'var(--tec-dark)', borderRadius: 999, padding: '3px 9px', cursor: 'pointer', maxWidth: 230, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                    onClick={() => { const n = [...subtemas]; const cur = (n[i] || '').trim(); if (!cur.includes(t)) n[i] = cur ? cur + ' / ' + t : t; setSubtemas(n) }}>
                    + {k + 1}. {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14 }}>
          {fmt.mins.map((m, i) => (
            <div className="field" key={'t' + i}>
              <div className="field-label">Texto de Canvas · sesión {i + 1} (opcional)</div>
              <textarea rows={5} value={textos[i] || ''} placeholder="Pega aquí lo que dice Canvas para esta sesión. Se mostrará junto a tu planeación."
                onChange={(e) => { const n = [...textos]; n[i] = e.target.value; setTextos(n) }} />
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, background: '#FFF6E0', border: '1px solid var(--tec-amber)', borderRadius: 8, padding: '8px 12px', margin: '2px 0 12px' }}>
          <b>No pegues nombres ni datos de estudiantes.</b> Si el material cambia en Canvas, manda Canvas: aquí solo se acomoda junto a tu planeación.
        </div>
        <div style={{ ...muted, marginBottom: 12 }}>
          Los botones son <b>sugerencias</b> de los temas que suelen venir en esta SEDI; pueden cambiar sin aviso y manda Canvas, así que corrige lo que haga falta. Tú decides qué temas van en cada sesión según cómo avance tu clase. {NOTA_NOMBRE}
        </div>
        <button className="btn-primary" onClick={armar}>Armar mi SEDI</button>
      </div>

      {res && (
        <>
          <div style={{ ...card, borderColor: 'var(--tec-green-light)', display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.05em', color: 'var(--tec-green)' }}>SEDI {sedi.rom} · {horas(res.total)} EN {res.sesiones.length} SESIONES</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--tec-dark)', margin: '2px 0 8px' }}>{sedi.tema}</div>
              <div style={{ fontSize: 13 }}>
                <b>Pregunta de apertura:</b> {sedi.apertura}<br />
                <b>Producto del estudiante:</b> {sedi.producto} <span style={{ color: '#5b6b68' }}>(se empieza en la sesión 1 y se termina en la última)</span>
              </div>
            </div>
            <button className="btn-primary" style={{ background: 'var(--tec-amber-dark, #b45309)' }} onClick={() => { onRescate(); trackUso('SEDI · Nadie participa', null, '') }}>
              Nadie participa
            </button>
          </div>

          {res.sesiones.map((ses) => (
            <div key={ses.n} style={{ ...card, borderColor: 'var(--tec-green-light)' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--tec-dark)', marginBottom: 2 }}>Sesión {ses.n} · {horas(ses.minutos)}</div>
              <div style={{ ...muted, marginBottom: 10 }}>Tema(s) en Canvas: <b>{ses.subtema || '[escríbelo arriba]'}</b></div>
              {(res.textos[ses.n - 1] || '').trim() && (
                <div style={{ background: 'var(--tec-green-50)', border: '1px solid var(--tec-green-light)', borderRadius: 8, padding: '10px 12px', marginBottom: 10, fontSize: 12.5 }}>
                  <b>Lo que dice Canvas para esta sesión</b>
                  <div style={{ whiteSpace: 'pre-wrap', marginTop: 4, color: '#3a4a47' }}>{res.textos[ses.n - 1].trim()}</div>
                </div>
              )}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, minWidth: 640 }}>
                  <thead>
                    <tr style={{ background: 'var(--tec-green-50)', textAlign: 'left' }}>
                      {['Fase CLARA', 'Min', 'Qué haces tú', 'Qué hacen ellos', 'Actividad sugerida'].map((t) => <th key={t} style={{ padding: '8px 10px', fontWeight: 600 }}>{t}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {ses.bloques.map((b) => (
                      <tr key={b.id} style={{ borderTop: '1px solid #e8eeec', verticalAlign: 'top' }}>
                        <td style={{ padding: '9px 10px', fontWeight: 600 }}>{b.nombre}</td>
                        <td style={{ padding: '9px 10px' }}>{b.minutos}</td>
                        <td style={{ padding: '9px 10px' }}>{b.docente}</td>
                        <td style={{ padding: '9px 10px' }}>{b.estudiante}</td>
                        <td style={{ padding: '9px 10px' }}>
                          {b.continua && <div style={{ marginBottom: 6 }}><b>Retoma y termina el producto</b> de la sesión anterior: {sedi.producto}.</div>}
                          {b.actividades.map((a) => (
                            <div key={a.id} style={{ marginBottom: 6 }}>
                              <b>{a.nombre}</b> <span style={{ color: '#8a9895' }}>({a.id} · ~{a.min} min)</span><br />
                              <span style={{ color: '#5b6b68' }}>{a.como}</span>
                            </div>
                          ))}
                          {b.excede && <div style={{ color: '#9a6a00', fontSize: 11.5 }}>Suman {b.suma} min y el bloque tiene {b.minutos}: haz una completa y de la otra solo lo esencial.</div>}
                          <div style={{ color: '#7b6a30', fontSize: 11.5, marginTop: 4 }}><b>Si nadie participa:</b> {b.planB}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div style={card}>
            <b style={{ fontSize: 13 }}>Cierra cada sesión con una de estas preguntas:</b>
            <ul style={{ margin: '4px 0 0', paddingLeft: 20, lineHeight: 1.6, fontSize: 13 }}>
              {PREGUNTAS_CIERRE.map((q) => <li key={q}>{q}</li>)}
            </ul>
            {sedi.cuidado && (
              <div style={{ marginTop: 12, fontSize: 12.5, background: '#FFF6E0', border: '1px solid var(--tec-amber)', borderRadius: 8, padding: '10px 12px' }}>
                <b>Cuidado en este tema:</b> {sedi.cuidado}
              </div>
            )}
            <div style={{ marginTop: 12, ...muted }}>{RECORDATORIO_PASO}</div>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <button className="btn-secondary" onClick={async () => { if (await copyToClipboard(aTextoPlano(md))) { setCopiado(true); trackUso('SEDI · Copiar', null, ''); setTimeout(() => setCopiado(false), 1500) } }}>
                <Icon.Copy size={13} /> {copiado ? 'Copiado' : 'Copiar'}
              </button>
              <button className="btn-secondary" onClick={() => { exportToWord(`SEDI ${sedi.rom} · ${sedi.tema}`, md); trackUso('SEDI · Word', null, '') }}>
                <Icon.Download size={13} /> Word
              </button>
              <button className="btn-secondary" onClick={() => { printContent(`SEDI ${sedi.rom} · ${sedi.tema}`, markdownToHtml(md)); trackUso('SEDI · PDF', null, '') }}>
                <Icon.Print size={13} /> PDF
              </button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

function Banco() {
  const [fase, setFase] = useState('')
  const [tema, setTema] = useState('')
  const [maxMin, setMaxMin] = useState('')
  const [sediN, setSediN] = useState('')
  const temas = [...new Set(ACTIVIDADES.map((a) => a.tema))].sort((a, b) => a.localeCompare(b, 'es'))
  const idsSedi = sediN ? SEDIS.find((s) => s.n === Number(sediN)).acts : null
  const lista = ACTIVIDADES.filter((a) =>
    (!fase || a.fase === fase) && (!tema || a.tema === tema) &&
    (!maxMin || a.min <= Number(maxMin)) && (!idsSedi || idsSedi.includes(a.id)))
  return (
    <div style={card}>
      <div style={h}>Banco de actividades SEDI ({ACTIVIDADES.length})</div>
      <div style={{ ...muted, marginBottom: 12 }}>Son propuestas: pruébalas con tu grupo y quédate con las que te funcionen.</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 12 }}>
        <div className="field"><div className="field-label">Para mi SEDI</div>
          <select value={sediN} onChange={(e) => setSediN(e.target.value)}><option value="">Todas</option>{SEDIS.map((s) => <option key={s.n} value={s.n}>{s.rom} · {s.tema}</option>)}</select></div>
        <div className="field"><div className="field-label">Fase</div>
          <select value={fase} onChange={(e) => setFase(e.target.value)}><option value="">Todas</option>{['Contextualizar', 'Práctica', 'Diálogo', 'Retroalimentar', 'Anclar el propósito'].map((f) => <option key={f}>{f}</option>)}</select></div>
        <div className="field"><div className="field-label">Tema</div>
          <select value={tema} onChange={(e) => setTema(e.target.value)}><option value="">Todos</option>{temas.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="field"><div className="field-label">Duración máxima</div>
          <select value={maxMin} onChange={(e) => setMaxMin(e.target.value)}><option value="">Cualquiera</option><option value="10">10 min</option><option value="20">20 min</option><option value="30">30 min</option><option value="45">45 min</option></select></div>
      </div>
      <div style={{ ...muted, margin: '4px 0 10px' }}>{lista.length} actividades</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }}>
        {lista.map((a) => (
          <div key={a.id} style={{ border: '1px solid #e3ebe8', borderRadius: 12, padding: '12px 14px' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--tec-dark)' }}>{a.nombre}</div>
            <div style={{ fontSize: 11.5, color: 'var(--tec-green)', margin: '2px 0 6px' }}>{a.id} · {a.fase} · {a.min} min · {a.tema}</div>
            <div style={{ fontSize: 12.5, color: '#4a5a57', lineHeight: 1.45 }}>{a.como}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Autoevaluacion() {
  const [marcas, setMarcas] = useState({})
  const total = AUTOEVALUACION.filter((_, i) => marcas[i]).length
  return (
    <div style={card}>
      <div style={h}>Autoevaluación al terminar la semana</div>
      <div style={{ ...muted, marginBottom: 12 }}>Es solo para ti: no se guarda ni se envía a nadie.</div>
      {AUTOEVALUACION.map((t, i) => (
        <label key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '7px 0', fontSize: 13.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={!!marcas[i]} onChange={(e) => setMarcas({ ...marcas, [i]: e.target.checked })} />
          {t}
        </label>
      ))}
      <div style={{ marginTop: 12, fontSize: 13.5 }}>
        <b>{total} de {AUTOEVALUACION.length}</b>{' '}
        {total === AUTOEVALUACION.length ? '· Excelente: así se vive una SEDI.' : total >= 5 ? '· Vas muy bien; mira qué punto falta para la próxima.' : total > 0 ? '· Elige un punto para fortalecer en tu próxima sesión.' : ''}
      </div>
    </div>
  )
}

export default function SEDI({ onBack }) {
  const [tab, setTab] = useState('sesion')
  const [rescate, setRescate] = useState(false)

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <div>
          <h2 className="tool-panel-title">SEDI · Semana de Desarrollo Integral</h2>
          <p className="tool-panel-subtitle">
            Solo si te asignaron SEDI. Elige tu tema y recibe una sesión lista para dar. <b>Menos leer, más vivir.</b>
          </p>
        </div>
        <button className="back-btn" onClick={onBack}><Icon.ChevronL size={12} /> Volver</button>
      </div>

      <div className="btn-row" style={{ marginBottom: 16 }}>
        {TABS.map((t) => (
          <button key={t.id} className="btn-secondary" onClick={() => setTab(t.id)}
            style={tab === t.id ? { background: 'var(--tec-green)', color: '#fff', borderColor: 'var(--tec-green)' } : undefined}>
            {t.label}
          </button>
        ))}
        <button className="btn-secondary" style={{ marginLeft: 'auto', borderColor: 'var(--tec-amber)', color: 'var(--tec-amber-dark, #b45309)' }}
          onClick={() => { setRescate(true); trackUso('SEDI · Nadie participa', null, '') }}>
          Nadie participa
        </button>
      </div>

      {rescate && <Rescate onClose={() => setRescate(false)} />}

      {tab === 'sesion' && <Sesion onRescate={() => setRescate(true)} />}
      {tab === 'banco' && <Banco />}
      {tab === 'auto' && <Autoevaluacion />}
    </div>
  )
}