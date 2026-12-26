import { useState } from 'react'
import { callClaude, SYSTEM_CLARA, HelpTip, Icon, MarkdownOutput, markdownToHtml } from '../components.jsx'
import { saveGenerated } from '../storage.js'
import { exportToWord, copyToClipboard, printContent } from '../export.js'
import { trackUso } from '../analytics.js'   // ← LÍNEA NUEVA 1

// Minutos por fase (C, L, A, R, A) para cada duración de Plan 18. Cada fila suma la duración total.
const FASES_MIN = {
  90:  [14, 22, 23, 18, 13],
  120: [18, 30, 30, 24, 18],
  180: [27, 45, 45, 36, 27],
  240: [36, 60, 60, 48, 36],
}

export default function DisenoDeClase({ prefill, onBack }) {
  const [materia, setMateria] = useState(prefill?.materia || '')
  const [tema, setTema] = useState(prefill?.tema || '')
  const [competencia, setCompetencia] = useState(prefill?.competencia || '')
  const [perfil, setPerfil] = useState('mixto')
  const [sesiones, setSesiones] = useState(1)
  const [contexto, setContexto] = useState('')
  const [plan, setPlan] = useState('maps')           // 'maps' (por defecto) | 'plan18'
  const [duracion, setDuracion] = useState(120)      // solo Plan 18: 90, 120, 180 o 240 min en una sola clase seguida
  const [cierreMateria, setCierreMateria] = useState('examen') // solo Plan 18: 'examen' | 'proyecto'
  const [previaA, setPreviaA] = useState('ninguno')     // solo Plan 18: 'ninguno' | 'parcial1' | 'parcial2' | 'final'
  const [certificacion, setCertificacion] = useState(prefill?.certificacion ? 'si' : 'no')
  const [certNombre, setCertNombre] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  async function generar() {
    setLoading(true); setError(''); setOutput(''); setSaved(false)
    setLoadingMsg('Diseñando la fase Contextualizar...')
    const msgs = [
      'Diseñando la fase Contextualizar...',
      'Planeando Llevar a la práctica...',
      'Activando diálogo e interacción...',
      'Ajustando retroalimentación...',
      'Anclando el propósito al estudiante...',
    ]
    let i = 0
    const int = setInterval(() => {
      i = (i + 1) % msgs.length
      setLoadingMsg(msgs[i])
    }, 1800)

    try {
      const perfilTxt = perfil === 'no-lector'
        ? 'la mayoría de los estudiantes NO lee el material antes de la clase'
        : perfil === 'mixto'
        ? 'solo algunos estudiantes leen el material antes de la clase'
        : 'casi todos los estudiantes leen el material antes de la clase'
      const adaptacion = perfil === 'no-lector' || perfil === 'mixto'
        ? '\n\nIMPORTANTE · Adaptación porque no todos los estudiantes leen el material antes de la clase: no des por hecha la lectura previa; en Contextualizar presenta en pocos minutos lo esencial. Incluye explícitamente recursos audiovisuales, infografías, audios, trabajo oral/grupal en lugar de lectura larga. Las fases Contextualizar y Activar el diálogo deben apoyarse en imagen/video.'
        : ''

      const certLine = certificacion === 'si'
        ? `\n\nMODO CERTIFICACIÓN: la materia lleva la certificación externa "${certNombre || 'no especificada'}". Alinea cada sesión con el temario oficial de la certificación. Añade al final de cada sesión una micro-práctica del tipo de pregunta o reto que se evalúa en la certificación.`
        : ''

      const esP18 = plan === 'plan18'
      const [mC, mL, mA, mR, mN] = FASES_MIN[duracion] || FASES_MIN[120]
      const pausa = duracion >= 180
        ? `\n\nComo la sesión es larga (${duracion} min seguidos), incluye una pausa breve de 10 minutos que NO cuenta dentro de la distribución y reparte la práctica en dos bloques para sostener la atención.`
        : ''
      const cierreLine = cierreMateria === 'proyecto'
        ? 'La materia cierra con un PROYECTO final: en "Evidencia de cierre" indica qué avance concreto del proyecto se logra en la sesión.'
        : 'La materia cierra con un EXAMEN final: en "Evidencia de cierre" incluye una micro-práctica con reactivos o preguntas tipo examen sobre lo visto.'
      const previaTxt = { parcial1: 'el Parcial 1', parcial2: 'el Parcial 2', final: cierreMateria === 'proyecto' ? 'la entrega o presentación del proyecto final' : 'el examen final' }[previaA]
      const previaLine = previaTxt
        ? `\nESTA SESIÓN ES PREVIA A ${previaTxt.toUpperCase()}: dedica parte de la práctica a repasar y consolidar lo necesario para esa evaluación, sin inventar el contenido ni los criterios de evaluación; si no los conoces, sugiere que el docente los confirme con su programa de la materia.`
        : ''
      const promptPlan18 = `Diseña una planeación de ${sesiones} sesión(es) para Plan 18. Cada sesión es una clase de ${duracion} min seguidos. Plan 18 dura todo el semestre y sus clases pueden ser una o dos veces por semana. Usa el modelo CLARA como GUÍA FLEXIBLE: las cinco fases deben aparecer, con los tiempos indicados abajo, que puedes ajustar unos pocos minutos si la actividad lo requiere (la suma debe seguir siendo ${duracion} min). No menciones módulos, Assessment ni Reto Final: eso es de otro modelo.

Materia: ${materia}
Tema de la(s) sesión(es): ${tema || 'inferir del contexto'}
Competencia a desarrollar: ${competencia}
Lectura previa del grupo: ${perfilTxt}
Contexto adicional: ${contexto || 'ninguno'}
${cierreLine}${previaLine}${adaptacion}${certLine}${pausa}

Para CADA sesión (1 a ${sesiones}), entrega un markdown con estos encabezados:

## Sesión N · [Título]

**Aprendizaje esperado:** (1 frase clara)

### Distribución de ${duracion} min

| Fase | Tiempo | Actividades concretas |
|------|--------|----------------------|
| C · Contextualizar | ${mC} min | ... |
| L · Llevar a la práctica | ${mL} min | ... |
| A · Activar el diálogo | ${mA} min | ... |
| R · Retroalimentar | ${mR} min | ... |
| A · Anclar el propósito | ${mN} min | ... |

### Recursos necesarios
(lista de 3-5 recursos concretos)

### Evidencia de cierre
(qué entrega el estudiante al terminar la sesión)

Extensión: máx ${500 + sesiones * 350} palabras total. Prioriza claridad sobre teoría.`

      const prompt = esP18 ? promptPlan18 : `Diseña una planeación de ${sesiones} sesión(es) de 120 min cada una siguiendo el modelo CLARA.

Materia: ${materia}
Tema de la(s) sesión(es): ${tema || 'inferir del contexto'}
Competencia a desarrollar: ${competencia}
Lectura previa del grupo: ${perfilTxt}
Contexto adicional: ${contexto || 'ninguno'}${adaptacion}${certLine}

Para CADA sesión (1 a ${sesiones}), entrega un markdown con estos encabezados:

## Sesión N · [Título]

**Aprendizaje esperado:** (1 frase clara)

### Distribución de 120 min

| Fase | Tiempo | Actividades concretas |
|------|--------|----------------------|
| C · Contextualizar (15%) | 18 min | ... |
| L · Llevar a la práctica (25%) | 30 min | ... |
| A · Activar el diálogo (25%) | 30 min | ... |
| R · Retroalimentar (20%) | 24 min | ... |
| A · Anclar el propósito (15%) | 18 min | ... |

### Recursos necesarios
(lista de 3-5 recursos concretos)

### Evidencia de cierre
(qué entrega el estudiante al terminar la sesión)

Extensión: máx ${500 + sesiones * 350} palabras total. Prioriza claridad sobre teoría.`

      const maxTokens = 1200 * sesiones + 1000   // ← AJUSTE: crece con las sesiones, antes era fijo en 2200
      const systemFinal = esP18
        ? SYSTEM_CLARA + '\n\nCONTEXTO PLAN 18: esta consulta es para docentes de Plan 18, que imparten clases de varias horas seguidas, una o dos veces por semana, durante todo el semestre (no clases diarias de 120 min). Respeta la duración y los tiempos que se indican en la solicitud; ignora cualquier mención de 120 min o de módulos de 8 semanas.'
        : SYSTEM_CLARA
      const text = await callClaude(prompt, systemFinal, maxTokens)
      clearInterval(int)
      setOutput(text)
      setLoadingMsg('')
      trackUso(plan === 'plan18' ? 'Diseño de clase · Plan 18' : 'Diseño de clase', null, materia)   // ← LÍNEA NUEVA 2 (generación exitosa + materia)
    } catch (e) {
      clearInterval(int)
      setError(e.message)
      setLoadingMsg('')
    } finally {
      setLoading(false)
    }
  }

  function guardar() {
    if (!output) return
    saveGenerated({
      type: 'planeacion',
      title: `${materia || 'Diseño de clase'}${tema ? ' · ' + tema : ''}`,
      meta: `${sesiones} sesión${sesiones > 1 ? 'es' : ''} · ${perfil}${plan === 'plan18' ? ` · Plan 18 · ${duracion} min` : ''}${certificacion === 'si' ? ' · Certificación' : ''}`,
      content: output,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function descargar() {
    if (!output) return
    exportToWord(`Diseño de clase · ${materia} · ${tema || 'sesión'}`, output)
  }

  function imprimir() {
    if (!output) return
    printContent(`Diseño de clase · ${materia}`, markdownToHtml(output))
  }

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <div>
          <h2 className="tool-panel-title">Diseño de clase</h2>
          <p className="tool-panel-subtitle">
            {plan === 'plan18'
              ? `Genera una o varias sesiones de ${duracion} min (Plan 18) con CLARA como guía flexible.`
              : 'Genera una o varias sesiones de 120 min respetando la distribución oficial 15/25/25/20/15.'}
          </p>
        </div>
        <button className="back-btn" onClick={onBack}><Icon.ChevronL size={12} /> Volver</button>
      </div>

      <div className="why-box">
        <b>¿Qué es esto?</b> Tu plan de clase en formato CLARA. La IA lo redacta, tú lo revisas. Reemplaza 30-60 min de preparación manual.
      </div>

      <div className="field">
        <div className="field-label">
          ¿Para qué plan es esta clase?
          <HelpTip text="MAPS: clases diarias dentro de un módulo de 8 semanas (sesiones de 120 min). Plan 18: clases de 1.5, 2, 3 o 4 horas seguidas, una o dos veces por semana, durante todo el semestre. Si no estás seguro, deja MAPS." />
        </div>
        <select value={plan} onChange={(e) => setPlan(e.target.value)}>
          <option value="maps">MAPS (módulos de 8 semanas)</option>
          <option value="plan18">Plan 18 (todo el semestre)</option>
        </select>
      </div>

      <div className="row">
        <div className="field">
          <div className="field-label">
            Materia
            <HelpTip text="Escribe el nombre tal como aparece en tu acta de carga. Ejemplos: 'Cálculo Diferencial', 'Innovación y emprendimiento', 'Marketing Digital'." />
          </div>
          <input value={materia} onChange={(e) => setMateria(e.target.value)} placeholder="Ej. Innovación y emprendimiento" />
        </div>
        <div className="field">
          <div className="field-label">Tema de la sesión</div>
          <input value={tema} onChange={(e) => setTema(e.target.value)} placeholder="Ej. Empatizar con usuarios" />
        </div>
      </div>

      <div className="field">
        <div className="field-label">
          Competencia a desarrollar
          <HelpTip text="Es lo que el estudiante será capaz de HACER al final, no lo que sabrá. Usa verbos de acción: diseña, propone, resuelve, argumenta. Ej: 'Propone soluciones innovadoras con viabilidad económica'." />
        </div>
        <textarea value={competencia} onChange={(e) => setCompetencia(e.target.value)} placeholder="Ej. Argumenta ideas con evidencia para persuadir a un público específico." />
      </div>

      <div className="row-3">
        <div className="field">
          <div className="field-label">
            Sesiones
            <HelpTip text={plan === 'plan18' ? 'Cuántas clases planeamos de una vez. Cada una sigue CLARA como guía.' : 'Cuántas clases de 120 min planeamos de una vez. Cada una respeta la distribución CLARA.'} />
          </div>
          <select value={sesiones} onChange={(e) => setSesiones(Number(e.target.value))}>
            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div className="field">
          <div className="field-label">
            Lectura previa del grupo
            <HelpTip text="¿Tus estudiantes suelen leer el material antes de la clase? Si solo algunos leen, o casi nadie, la IA no dará por hecha la lectura: incluirá audios, videos e infografías en lugar de lecturas largas." />
          </div>
          <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
            <option value="lector">Casi todos leen</option>
            <option value="mixto">Solo algunos leen (recomendado)</option>
            <option value="no-lector">La mayoría no lee</option>
          </select>
        </div>
        <div className="field">
          <div className="field-label">
            Certificación
            <HelpTip text="Si la materia lleva certificación externa (Scrum, AWS, Six Sigma, Google, etc.), la IA alinea cada sesión al temario oficial de la certificación." />
          </div>
          <select value={certificacion} onChange={(e) => setCertificacion(e.target.value)}>
            <option value="no">Sin certificación</option>
            <option value="si">Sí · modo certificación</option>
          </select>
        </div>
      </div>

      {certificacion === 'si' && (
        <div className="field">
          <div className="field-label">Nombre de la certificación</div>
          <input value={certNombre} onChange={(e) => setCertNombre(e.target.value)} placeholder="Ej. Scrum Fundamentals · AWS Cloud Practitioner · Google Ads" />
        </div>
      )}

      {plan === 'plan18' && (
        <div className="field">
          <div className="field-label">
            ¿Esta sesión es previa a una evaluación?
            <HelpTip text="Si la clase prepara un parcial, el examen final o la entrega del proyecto, la sesión incluye repaso y consolidación para ese momento. Si no, deja Ninguna." />
          </div>
          <select value={previaA} onChange={(e) => setPreviaA(e.target.value)}>
            <option value="ninguno">Ninguna</option>
            <option value="parcial1">Sí, previa al Parcial 1</option>
            <option value="parcial2">Sí, previa al Parcial 2</option>
            <option value="final">Sí, previa al cierre ({cierreMateria === 'proyecto' ? 'entrega del proyecto' : 'examen final'})</option>
          </select>
        </div>
      )}

      {plan === 'plan18' && (
        <div className="row">
          <div className="field">
            <div className="field-label">
              Duración de cada clase
              <HelpTip text="Cuánto dura cada clase, en un solo bloque seguido (aunque tengas dos clases por semana). La IA reparte las cinco fases CLARA en ese tiempo." />
            </div>
            <select value={duracion} onChange={(e) => setDuracion(Number(e.target.value))}>
              <option value={90}>1.5 horas (90 min)</option>
              <option value={120}>2 horas (120 min)</option>
              <option value={180}>3 horas (180 min)</option>
              <option value={240}>4 horas (240 min)</option>
            </select>
          </div>
          <div className="field">
            <div className="field-label">
              ¿Cómo cierra tu materia?
              <HelpTip text="Si cierra con examen final, la sesión incluye práctica tipo examen. Si cierra con proyecto, la sesión indica el avance del proyecto." />
            </div>
            <select value={cierreMateria} onChange={(e) => setCierreMateria(e.target.value)}>
              <option value="examen">Con examen final</option>
              <option value="proyecto">Con proyecto final</option>
            </select>
          </div>
        </div>
      )}

      <div className="field">
        <div className="field-label">
          {plan === 'plan18' ? 'Cómo trabaja tu materia (opcional)' : 'Contexto adicional (opcional)'}
          {plan === 'plan18' && <HelpTip text="En Plan 18 cada materia tiene su dinámica. Cuéntala en una línea: tipo de tareas, parciales, entregas del proyecto, tamaño del grupo. La IA lo toma en cuenta." />}
        </div>
        <input value={contexto} onChange={(e) => setContexto(e.target.value)} placeholder={plan === 'plan18' ? 'Ej. 32 estudiantes · tareas semanales · proyecto con tres entregas · 2 parciales' : 'Ej. 32 estudiantes · modalidad híbrida · campus Cancún'} />
      </div>

      <button className="btn-primary" onClick={generar} disabled={loading || !materia || !competencia}>
        {loading ? <><span className="loading-dot" /> {loadingMsg || 'Generando...'}</> : <><Icon.Sparkles size={14} /> Generar diseño de clase</>}
      </button>

      {error && <div className="error">{error}</div>}

      {output && (
        <>
          <MarkdownOutput markdown={output} />
          <div className="btn-row">
            <button className="btn-secondary" onClick={guardar}>
              <Icon.Save size={13} /> {saved ? 'Guardado' : 'Guardar'}
            </button>
            <button className="btn-secondary" onClick={() => copyToClipboard(output)}>
              <Icon.Copy size={13} /> Copiar texto
            </button>
            <button className="btn-secondary" onClick={descargar}>
              <Icon.Download size={13} /> Descargar Word
            </button>
            <button className="btn-secondary" onClick={imprimir}>
              <Icon.Print size={13} /> Imprimir / PDF
            </button>
          </div>
        </>
      )}
    </div>
  )
}