/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-61",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "TEMA 6.1<br>INTRODUCCIÓN<br>A LA ATMÓSFERA",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "11th – 2027",
  total_estudiantes: 25,      // para la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  separata: "Separata 6.1"
};

/* Una sola clase de 90 minutos con su actividad incluida, como en el Canva. */
const CLASES = [
  { t: "Introducción a la atmósfera", c: "#0A6EBD",
    lec: [["#0A6EBD", "Atmósfera y energía", ["¿Qué fuerza mantiene la atmósfera unida a la Tierra?", "¿A qué altura se encuentra sobre todo el ozono y para qué sirve?", "Además del Sol, ¿qué fuentes locales de energía existen?"]],
      ["#3D3A8C", "Carbono negro", ["¿Qué porcentaje viene de cada fuente: biocombustibles, combustibles fósiles y biomasa?", "¿Qué tamaño tienen sus partículas?", "¿Qué diferencia hay entre su efecto directo y su efecto indirecto?"]],
      ["#00796B", "Clima", ["¿Con qué varía el forzamiento radiativo?", "¿Qué es el oscurecimiento global o regional?", "¿Cuánto calentamiento añaden los otros GEI, en comparación con el CO₂?"]]],
    ticket: ["Gases y capas", "Calentamiento diferencial", "Modelo tricelular", "GEI y aerosoles", "Forzamiento radiativo", "Efecto invernadero"] }];

/* Actividad y lista de cotejo: texto del Canva y de la separata 6.1. */
const ACT = {
  1: { num: 1, ind: true, rel: 30, ct: "Consigna", t: "explica sobre el sistema atmosférico a partir del desarrollo de un diagrama de sistemas de manera personal mostrando las partes de la atmósfera, el modelo tricelular (circulación atmosférica) y el efecto invernadero (GEI).",
    c: ["Identifica las partes de la atmósfera, las células atmosféricas y los procesos del efecto invernadero.", "Diseña un diagrama de sistemas ubicando todos los elementos (depósitos de energía) y sus respectivos flujos (transferencias o transformaciones).", "Ejecuta el diseño en una hoja A4."],
    l: ["Identifica y ubica las cinco partes de la atmósfera en el diagrama (troposfera, estratosfera, mesosfera, termosfera, exosfera).", "Representa las tres células del modelo tricelular (célula de Hadley, célula de Ferrel, célula Polar) en el diagrama.", "Incluye los procesos del efecto invernadero (absorción de radiación infrarroja por GEI, reemisión de calor).", "El diagrama de sistemas muestra depósitos de energía (atmósfera, superficie terrestre, océanos, nubes).", "El diagrama incluye flechas que representan flujos (transferencias o transformaciones) entre los depósitos.", "Ejecuta el diseño completo en una hoja A4 de manera ordenada y legible."] } };
