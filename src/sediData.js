// ============================================================
// SEDI · Semana de Desarrollo Integral — contenido de la herramienta
// Fuente: documento «SEDI en Aula CLARA: sustento y contenido para la app» (23 dic 2026)
// y tabla «Orden correcto SEDIs» (actualizada en diciembre de 2026).
// Los nombres oficiales vienen de esa tabla. Las preguntas, actividades y productos
// son PROPUESTAS que aún no se han probado con grupos.
// Para cambiar un texto o una actividad: edita solo este archivo.
// ============================================================

export const REGLAS = [
  ['Canvas es apoyo, no guion.', 'No se lee en voz alta.'],
  ['La mitad de la sesión la hacen los estudiantes.', ''],
  ['Cada quien se lleva algo propio:', 'un horario, un plan, una carta, un compromiso.'],
  ['Compartir lo personal es voluntario.', 'Se vale decir «paso».'],
  ['Se cierra con «¿para qué me sirve esto?»', 'en su vida y en su carrera.'],
]

// Bloques de la sesión (15 / 50 / 20 / 15) con los minutos oficiales para 60, 90 y 120 min
export const FASES = [
  { id: 'C',  nombre: 'Contextualizar', min: { 60: 9, 90: 14, 120: 18, 180: 27 },
    docente: 'Lanza una pregunta o un caso cercano.', estudiante: 'Conecta con algo que le pasa.',
    fases: ['Contextualizar'], respaldo: ['S04', 'S03'],
    planB: 'Que respondan en silencio y sin nombre (S02 Termómetro del grupo o S03 ¿Verdad o mito?) y comenta solo lo que ves en el conjunto.' },
  { id: 'P',  nombre: 'Llevar a la práctica y Activar el diálogo', min: { 60: 30, 90: 45, 120: 60, 180: 90 },
    docente: 'Da una instrucción clara y acompaña.', estudiante: 'Hace, contrasta y conversa.',
    fases: ['Práctica', 'Diálogo'], respaldo: [],
    planB: 'Pasa a parejas rotativas (S13): hablar con una sola persona cuesta mucho menos que hablar con todo el salón.' },
  { id: 'R',  nombre: 'Retroalimentar', min: { 60: 12, 90: 18, 120: 24, 180: 36 },
    docente: 'Comenta avances, no personas.', estudiante: 'Ajusta su producto.',
    fases: ['Retroalimentar'], respaldo: ['S16', 'S17'],
    planB: 'Usa el semáforo (S17) o pide «Dos fortalezas y una idea» (S16) por escrito: nadie tiene que hablar.' },
  { id: 'A',  nombre: 'Anclar el propósito', min: { 60: 9, 90: 13, 120: 18, 180: 27 },
    docente: 'Une el tema con la carrera.', estudiante: 'Escribe su compromiso.',
    fases: ['Anclar el propósito'], respaldo: ['S20', 'S19'],
    planB: 'El compromiso se escribe y no se lee en voz alta: basta con que cada quien lo guarde (S19 o S20).' },
]

export const PREGUNTAS_CIERRE = [
  '¿Qué de hoy usarías mañana mismo?',
  '¿En qué momento de tu carrera vas a necesitar esto?',
  '¿Qué cambiarías de tu semana después de esta sesión?',
  '¿A quién le serviría que le cuentes lo que aprendiste?',
]

export const AUTOEVALUACION = [
  'Los estudiantes trabajaron al menos la mitad del tiempo',
  'No leí Canvas en voz alta',
  'Usé un ejemplo de ellos, no solo mío',
  'Di la instrucción por escrito y coincidía con Canvas',
  'Nadie fue obligado a compartir algo personal',
  'Cada quien se llevó un producto',
  'Cerramos con «para qué sirve»',
]

// Ideas rápidas del botón «Nadie participa» (todas salen del banco de actividades)
export const RESCATE = [
  { titulo: 'Que lo escriban primero', texto: 'Dales un minuto para escribirlo en silencio. Nadie lo lee en voz alta; después pregunta quién quiere compartir una línea. Con dos o tres voluntarios alcanza.', ref: 'S19' },
  { titulo: 'Respuesta anónima', texto: 'Que cada quien responda sin nombre (papel o formulario) y tú muestras solo el conjunto: «el grupo llegó así».', ref: 'S02' },
  { titulo: 'Díselo a quien está a tu lado', texto: 'Una pregunta, cuatro personas distintas, dos minutos cada una. Después pide una idea por persona, no una intervención larga.', ref: 'S13' },
  { titulo: 'Vota con el cuerpo', texto: 'Cuatro esquinas del salón, cuatro posturas. Se mueven, eligen y solo después se conversa con quien piensa distinto.', ref: 'S14' },
  { titulo: 'Semáforo, sin hablar', texto: 'Cada quien marca qué quedó claro, qué a medias y qué no. Tú ajustas la clase con lo que ves.', ref: 'S17' },
  { titulo: 'Una pausa antes de seguir', texto: 'Cinco minutos de pausa de atención plena (participar es opcional) para bajar la tensión y retomar.', ref: 'S18' },
]

export const RECORDATORIO_PASO = 'Decir «paso» es una respuesta válida. Nunca fuerces ni expongas a nadie frente al grupo.'

// Aviso para decir el nombre y propósito desde el primer minuto
export const NOTA_NOMBRE = 'Di el nombre oficial de esta SEDI y para qué sirve desde el primer minuto, a tus estudiantes y en tu anuncio de Canvas: algunos estudiantes han descrito un tema distinto al oficial.'

const CUIDADO_I_III = 'Nadie está obligado a compartir su historia. Usa casos ficticios cuando el tema sea sensible.'

export const SEDIS = [
  { n: 1,  rom: 'I',    tema: 'Propósito de vida',               apertura: '¿Qué te hace perder la noción del tiempo?',               acts: ['S05', 'S13', 'S19'], producto: 'Frase de propósito en borrador',         cuidado: CUIDADO_I_III },
  { n: 2,  rom: 'II',   tema: 'Optimización del tiempo',         apertura: '¿En qué se te fue el día de ayer?',                       acts: ['S01', 'S06', 'S20'], producto: 'Horario con un bloque protegido' },
  { n: 3,  rom: 'III',  tema: 'Gestión emocional',               apertura: '¿Qué haces cuando algo no sale como esperabas?',          acts: ['S02', 'S21', 'S18'], producto: 'Plan personal para una situación difícil', cuidado: CUIDADO_I_III },
  { n: 4,  rom: 'IV',   tema: 'Conciencia global',               apertura: '¿Qué cosa que usaste hoy viene de más lejos?',            acts: ['S22', 'S08', 'S14'], producto: 'Una acción local con impacto global' },
  { n: 5,  rom: 'V',    tema: 'Liderazgo interior',              apertura: '¿Qué decisión reciente te hizo sentir orgullo?',          acts: ['S23', 'S16', 'S20'], producto: 'Brújula de tres valores' },
  { n: 6,  rom: 'VI',   tema: 'Estrategias de pensamiento',      apertura: '¿Cuándo cambiaste de opinión por una buena razón?',       acts: ['S03', 'S24', 'S25'], producto: 'Un problema propio analizado' },
  { n: 7,  rom: 'VII',  tema: 'Bienestar físico',                apertura: '¿A qué hora del día tienes más energía?',                 acts: ['S26', 'S27', 'S20'], producto: 'Un hábito de descanso o movimiento',     cuidado: 'El temario toca antropometría y alimentación: trabaja con datos y casos ficticios. No pidas peso, medidas, dietas ni calorías a tus estudiantes, y no compares cuerpos.' },
  { n: 8,  rom: 'VIII', tema: 'Innovación social',               apertura: '¿Qué cambiarías de tu colonia si pudieras?',              acts: ['S28', 'S37', 'S29'], producto: 'Prototipo de solución' },
  { n: 9,  rom: 'IX',   tema: 'Liderazgo consciente',            apertura: '¿Qué hizo el mejor líder que has tenido?',                acts: ['S30', 'S15', 'S07'], producto: 'Compromiso como líder de equipo' },
  { n: 10, rom: 'X',    tema: 'Perfil profesional',              apertura: '¿Qué diría de ti un compañero de proyecto?',              acts: ['S11', 'S35', 'S09'], producto: 'Presentación de 60 segundos' },
  { n: 11, rom: 'XI',   tema: 'Ética y ciudadanía',              apertura: '¿Siempre es correcto lo que es legal?',                   acts: ['S31', 'S14', 'S04'], producto: 'Postura argumentada',                    cuidado: 'Debate la idea, no a la persona. No impongas tu postura política o religiosa.' },
  { n: 12, rom: 'XII',  tema: 'Finanzas personales',             apertura: '¿Cuál fue tu última compra por impulso?',                 acts: ['S12', 'S36', 'S32'], producto: 'Presupuesto y una meta de ahorro',       cuidado: 'Trabaja con cifras ficticias. No pidas ingresos ni deudas.' },
  { n: 13, rom: 'XIII', tema: 'Bienestar organizacional',        apertura: '¿Qué hace que alguien quiera quedarse en un trabajo?',    acts: ['S33', 'S15', 'S07'], producto: 'Tres mejoras para un equipo', cuidado: 'El temario incluye burnout: usa casos ficticios, no pidas que cuenten su propio desgaste y no diagnostiques. Si alguien lo necesita, oriéntalo al área de bienestar del campus.' },
  { n: 14, rom: 'XIV',  tema: 'Cultura de las organizaciones',   apertura: '¿En qué tipo de empresa no trabajarías?',                 acts: ['S34', 'S08', 'S09'], producto: 'Ficha de cultura de una empresa' },
]

// Temas que suelen aparecer en cada SEDI (Temarios EM27, dic 2026). Son SUGERENCIAS: pueden cambiar sin aviso y manda Canvas.
const TEMAS_SUGERIDOS = {
  1: ["Autoconocimiento y propósito personal", "Bienestar integral y equilibrio emocional", "Toma de decisiones con sentido", "Construcción del proyecto de vida y propósito en comunidad"],
  2: ["Auditoría de hábitos y herramientas de productividad", "Optimización de sistemas de planificación", "Gestión del enfoque y la energía", "Estrategias de adaptabilidad: planes de contingencia y resiliencia académica"],
  3: ["Naturaleza de las emociones: emociones positivas y negativas", "Integración de mis emociones", "Desafíos emocionales en el entorno universitario", "Resiliencia emocional en la vida cotidiana"],
  4: ["Pensamiento sistémico: entendiendo un mundo hiperconectado", "Macrotendencias globales y los ODS como marco de supervivencia global", "Mi profesión y el ecosistema: huella de carbono y cadenas de impacto", "El manifiesto del ciudadano global: actuar local, pensar global"],
  5: ["Autoconocimiento y la anatomía del liderazgo personal", "Gestión de creencias limitantes, mentalidad de crecimiento y resiliencia frente a la adversidad", "Integridad: alineación entre valores, pensamientos y acciones", "De liderarse a sí mismo a influir en el entorno"],
  6: ["Fundamentos del pensamiento y aprendizaje consciente", "Análisis de información", "Construcción de argumentos", "Aplicación del pensamiento crítico"],
  7: ["Fundamentos del bienestar físico y la antropometría", "Alimentación saludable, hidratación y prevención de enfermedades", "Actividad física y estilo de vida saludable", "Higiene del sueño y equilibrio integral"],
  8: ["Fundamentos del bienestar social", "Empatía estratégica y escucha activa", "Capital social y corresponsabilidad", "Impacto comunitario"],
  9: ["Del liderazgo tradicional a la influencia consciente", "Seguridad psicológica, empatía y vulnerabilidad en la gestión de equipos", "Capitalismo consciente y el propósito superior", "El líder como facilitador de valor compartido"],
  10: ["Avenidas de proyección profesional", "Preparación de la postulación", "Estrategias para entrevistas efectivas", "Práctica guiada de entrevista: evaluación y mejora"],
  11: ["De la ética académica a la ética profesional: el nuevo paradigma", "Dilemas morales en la industria moderna", "Ciudadanía global y Responsabilidad Social Corporativa (RSC)", "Marcos para la toma de decisiones en zonas grises: reputación y legado íntegro"],
  12: ["Finanzas personales y presupuesto", "Ahorro e inversión", "Plan de vida y retiro", "Prevención de riesgos: seguros, crédito y tarjetas de crédito"],
  13: ["Ecosistemas laborales: culturas saludables y señales de toxicidad", "Seguridad psicológica y comunicación asertiva en el entorno laboral", "El síndrome de burnout: detección temprana y gestión de límites profesionales", "Indicadores organizacionales, NOM-035 e intervenciones para el bienestar de los equipos"],
  14: ["El iceberg organizacional: mapeo de valores, artefactos y reglas no escritas","Culture fit: alineación entre mis valores innegociables y el entorno laboral","Política corporativa sana y comunicación organizacional: cómo leer lo que no se dice","El plan de los primeros 90 días: onboarding estratégico y adaptación al cambio"],
}
SEDIS.forEach((x) => { x.temas = TEMAS_SUGERIDOS[x.n] || [] })

// Banco de 37 actividades (propuestas)
const A = (id, nombre, fase, min, tema, como) => ({ id, nombre, fase, min, tema, como })
export const ACTIVIDADES = [
  A('S01', 'Mi día en un círculo', 'Contextualizar', 10, 'Tiempo', 'Dibuja 24 horas y colorea en qué las usó.'),
  A('S02', 'Termómetro del grupo', 'Contextualizar', 8, 'Emociones', 'Responde de forma anónima cómo llega hoy; se ve solo el conjunto.'),
  A('S03', '¿Verdad o mito?', 'Contextualizar', 10, 'Cualquiera', 'Vota cinco frases del tema y explica una.'),
  A('S04', 'Caso de un minuto', 'Contextualizar', 10, 'Cualquiera', 'Lee un caso breve y decide qué haría.'),
  A('S05', 'Una imagen, una historia', 'Contextualizar', 10, 'Propósito', 'Elige una imagen que represente su semestre.'),
  A('S06', 'Mi semana real', 'Práctica', 30, 'Tiempo', 'Arma su horario y protege un bloque para una meta.'),
  A('S07', 'Correo difícil', 'Práctica', 25, 'Comunicación', 'Reescribe un mensaje tenso en tono profesional.'),
  A('S08', 'Primer día en otro país', 'Práctica', 30, 'Interculturalidad', 'Resuelve un malentendido cultural en equipos.'),
  A('S09', 'Entrevista a quien ya está ahí', 'Práctica', 40, 'Empleabilidad', 'Prepara cinco preguntas para alguien del puesto que le interesa.'),
  A('S10', '¿Cuánto vale mi trabajo?', 'Práctica', 30, 'Empleabilidad', 'Investiga y compara sueldos de tres puestos de su carrera.'),
  A('S11', 'Mi presentación de 60 segundos', 'Práctica', 30, 'Marca personal', 'Escribe, ensaya y ajusta con un compañero.'),
  A('S12', 'Presupuesto de mi mes', 'Práctica', 30, 'Finanzas personales', 'Ordena ingresos y gastos ficticios; elige qué recortar.'),
  A('S13', 'Parejas rotativas', 'Diálogo', 20, 'Relaciones', 'Responde una pregunta con cuatro personas distintas.'),
  A('S14', 'Las cuatro esquinas', 'Diálogo', 15, 'Cualquiera', 'Toma postura y escucha a quien piensa distinto.'),
  A('S15', 'Juego de roles: jefe y equipo', 'Diálogo', 25, 'Manejo de conflictos', 'Actúa el conflicto y cambia de papel.'),
  A('S16', 'Dos fortalezas y una idea', 'Retroalimentar', 15, 'Cualquiera', 'Da dos aciertos y una sugerencia al producto de otro.'),
  A('S17', 'Semáforo de comprensión', 'Retroalimentar', 8, 'Cualquiera', 'Marca qué quedó claro, qué a medias y qué no.'),
  A('S18', 'Pausa de atención plena', 'Contextualizar', 5, 'Atención plena', 'Respira y observa el entorno; participar es opcional.'),
  A('S19', 'Carta a mi yo de fin de semestre', 'Anclar el propósito', 15, 'Propósito', 'Escribe una carta privada que no se entrega ni se lee.'),
  A('S20', 'Compromiso de siete días', 'Anclar el propósito', 10, 'Cualquiera', 'Elige una acción pequeña y a quién se la contará.'),
  A('S21', 'Ponle nombre', 'Práctica', 25, 'Gestión emocional', 'Identifica la emoción de un personaje ficticio y propone una respuesta.'),
  A('S22', '¿De dónde viene?', 'Práctica', 30, 'Conciencia global', 'Rastrea el origen de un objeto y a quiénes afecta producirlo.'),
  A('S23', 'Mi brújula', 'Práctica', 25, 'Liderazgo interior', 'Elige tres valores y los prueba con una decisión real.'),
  A('S24', 'Un problema, cuatro miradas', 'Práctica', 30, 'Pensamiento', 'Analiza un caso con datos, riesgos, ideas y personas.'),
  A('S25', 'Cinco porqués', 'Práctica', 20, 'Pensamiento', 'Pregunta «por qué» hasta llegar a la causa.'),
  A('S26', 'Mi energía de la semana', 'Práctica', 25, 'Bienestar físico', 'Marca cuándo tiene más energía según descanso, pausas y movimiento.'),
  A('S27', 'Pausa activa del grupo', 'Diálogo', 15, 'Bienestar físico', 'Cada equipo guía una pausa de dos minutos que todos puedan hacer.'),
  A('S28', 'Un problema de mi comunidad', 'Práctica', 30, 'Innovación social', 'Elige un problema local y describe a quién afecta.'),
  A('S29', 'Prototipo en papel', 'Práctica', 35, 'Innovación social', 'Dibuja una solución y la muestra a otro equipo.'),
  A('S30', 'La decisión del líder', 'Diálogo', 25, 'Liderazgo consciente', 'Decide en equipo ante un caso y explica a quién impacta.'),
  A('S31', 'Dilema con dos salidas', 'Diálogo', 25, 'Ética y ciudadanía', 'Defiende una postura y después la contraria.'),
  A('S32', '¿Contado o a meses?', 'Práctica', 25, 'Finanzas personales', 'Compara el costo total de una compra ficticia.'),
  A('S33', 'Diagnóstico de un equipo', 'Práctica', 30, 'Bienestar organizacional', 'Detecta qué desgasta a un equipo ficticio y propone tres mejoras.'),
  A('S34', 'Lee la cultura', 'Práctica', 30, 'Cultura organizacional', 'Revisa el sitio y las vacantes de una empresa y describe su cultura.'),
  A('S35', 'Entrevista de práctica', 'Práctica', 35, 'Entrevistas', 'En tríos: una persona entrevista, otra responde como candidata y la tercera observa y da retroalimentación.'),
  A('S36', 'Ahorro y retiro a largo plazo', 'Práctica', 30, 'Finanzas personales', 'Con cifras ficticias, compara ahorrar desde joven contra empezar tarde y qué cambia en el retiro.'),
  A('S37', 'Escucha en tríos', 'Práctica', 25, 'Escucha activa', 'Una persona cuenta una situación, otra solo escucha y parafrasea, la tercera observa qué ayudó a sentirse escuchada.'),
]

export const actividadPorId = (id) => ACTIVIDADES.find((a) => a.id === id)

// Formatos en que se imparte una SEDI (5 horas en total por materia).
// Para sumar uno (por ejemplo «una por día», 5 × 60 min), agrégalo aquí: el resto se adapta solo.
export const FORMATOS = [
  { id: '2-3', label: 'Dos sesiones: 2 h + 3 h', mins: [120, 180] },
  { id: '3-2', label: 'Dos sesiones: 3 h + 2 h', mins: [180, 120] },
  // { id: 'diaria', label: 'Una por día (5 × 1 h)', mins: [60, 60, 60, 60, 60] },
]

// Arma la SEDI completa (sin IA): reparte las actividades entre sesiones sin repetirlas.
// Los temas de Canvas no se reparten aquí: cada docente escribe los de cada sesión.
export function armarSesion(sedi, formatoId, subtemas = []) {
  const formato = FORMATOS.find((f) => f.id === formatoId) || FORMATOS[0]
  const N = formato.mins.length
  const usadas = new Set()
  const delSedi = sedi.acts.map(actividadPorId).filter(Boolean)

  const sesiones = formato.mins.map((minutos, i) => {
    const restantes = N - i
    const bloques = FASES.map((f) => {
      let acts = []
      let continua = false
      const pool = delSedi.filter((a) => f.fases.includes(a.fase) && !usadas.has(a.id))
      if (f.id === 'P') {
        const tomar = pool.length ? Math.min(2, Math.max(1, Math.ceil(pool.length / restantes))) : 0
        acts = pool.slice(0, tomar)
        if (acts.length === 0 && i > 0) continua = true // retoma y termina el producto de la sesión anterior
      } else {
        acts = pool.slice(0, 1)
        if (acts.length === 0) {
          const r = f.respaldo.map(actividadPorId).find((a) => a && !usadas.has(a.id))
          if (r) acts = [r]
        }
      }
      acts.forEach((a) => usadas.add(a.id))
      const mins = f.min[minutos]
      const suma = acts.reduce((t, a) => t + a.min, 0)
      return { ...f, minutos: mins, actividades: acts, suma, excede: suma > mins, continua }
    })
    return { n: i + 1, minutos, subtema: (subtemas[i] || '').trim(), bloques, primera: i === 0, ultima: i === N - 1 }
  })
  const total = formato.mins.reduce((t, m) => t + m, 0)
  return { sedi, formato, sesiones, total }
}