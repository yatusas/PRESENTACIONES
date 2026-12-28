/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-c3",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · FEBRERO",
  tema_html: "CLASE 3<br>EL TRABAJO<br>INTERNO (TI)",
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
  { num: 3, t: "El trabajo interno (TI)", c: "#B5471B", mm: "3", ticket: ["Requisitos del TI", "Los seis criterios", "Pregunta centrada", "Estrategia y tensión", "Tipos de datos", "Método repetible"] }];

/* Actividad formativa y lista de cotejo: texto de la separata 3. */
const ACT = {
  1: { num: 3, ind: true, ct: "Pasos de la actividad", t: "elabora una propuesta de investigación individual con una cuestión ambiental, una pregunta de investigación centrada, una estrategia con la tensión entre perspectivas y un método repetible de manera individual mostrando compromiso.",
    c: ["Percibir y comprender los requisitos y criterios del TI.", "Identificar una cuestión ambiental local y su contexto.", "Formular una pregunta de investigación centrada.", "Seleccionar una estrategia, las perspectivas en tensión y un método de obtención de datos.", "Elabora la propuesta y la revisa con los criterios A, B y C."],
    l: ["Explica una cuestión ambiental local o global con investigación de contexto y al menos dos fuentes citadas (criterio A).", "Formula una pregunta de investigación centrada: indica qué se mide o compara, dónde y en qué o en quiénes (criterio A).", "Describe una estrategia relacionada con la cuestión ambiental (criterio B).", "Explica la tensión entre dos perspectivas que genera la estrategia y cómo afecta sus resultados (criterio B).", "Describe un método repetible (técnica, materiales, pasos y tamaño de la muestra) que permite obtener datos suficientes (criterio C).", "Incluye consideraciones éticas y de seguridad, y las referencias completas de las fuentes."] } };
