/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-c1",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · FEBRERO",
  tema_html: "CLASE 1<br>LA PRUEBA 1",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "10th – 2027",
  total_estudiantes: 25,      // para la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [            // las cinco preguntas de la clase 1.1 Perspectivas
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]]
};

/* Una sola clase de 90 minutos con su actividad incluida. num = número de clase; mm = minutos de la metacognición. */
const CLASES = [
  { num: 1, t: "La prueba 1", c: "#0B6E4F", mm: "3", ticket: ["Componentes de la evaluación", "Leer las figuras", "Términos de instrucción", "Partes de una pregunta", "Tiempo por pregunta", "Esquema de calificación"] }];

/* Actividad formativa y lista de cotejo: texto exacto de la separata 1. */
const ACT = {
  1: { ind: true, ct: "Pasos de la actividad", t: "resuelve la prueba 1 del Caso 1 (Madre de Dios) en condiciones de examen, ajustando cada respuesta al término de instrucción y a los puntos, de manera individual mostrando responsabilidad.",
    c: ["Percibir y comprender la información del cuadernillo de consulta.", "Identificar el término de instrucción, las figuras y los puntos de cada pregunta.", "Extraer y procesar los datos (identificar, calcular, resumir).", "Organizar la respuesta según el término de instrucción.", "Resuelve la prueba dentro del tiempo establecido."],
    l: ["Resuelve todas las preguntas de la prueba 1 dentro de los 60 minutos.", "Ajusta cada respuesta al término de instrucción (una sola idea en «identifique», razones conectadas en «explique», fortalezas, limitaciones y juicio en «evalúe»).", "Da tantas ideas distintas como puntos indica cada pregunta.", "Usa datos de las figuras del cuadernillo de consulta e indica la figura que cita.", "Muestra la operación y las unidades en los cálculos.", "Vincula sus respuestas con el caso de Madre de Dios."] } };
