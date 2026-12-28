/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-c2",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · FEBRERO",
  tema_html: "CLASE 2<br>LA PRUEBA 2",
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
  { num: 2, t: "La prueba 2", c: "#00738A", mm: "3", ticket: ["Secciones A y B", "Calcular y describir", "Diagrama de sistemas", "Apartados (a), (b) y (c)", "Bandas de puntuación", "Plan de seis pasos"] }];

/* Actividad formativa y lista de cotejo: texto de la separata 2. Solo el primer criterio cambia: la prueba se ajustó a 56 minutos (pregunta 1 de la sección A) para que entre en la clase de 90. */
const ACT = {
  1: { num: 2, ind: true, ct: "Pasos de la actividad", t: "resuelve una versión reducida de la prueba 2 (Muestra 1) aplicando los términos de instrucción y el organizador de respuestas extendidas de manera individual mostrando responsabilidad.",
    c: ["Percibir y comprender la estructura de la prueba 2.", "Identificar el objetivo de evaluación de cada apartado.", "Organizar y secuenciar argumentos, perspectivas, ejemplos y conclusión.", "Seleccionar la terminología y los ejemplos pertinentes.", "Resuelve la prueba y autoevalúa su respuesta extendida con la lista de cotejo."],
    l: ["Resuelve la sección A (pregunta 1) y una pregunta de la sección B (5 o 6) dentro de los 56 minutos.", "En la sección A, ajusta cada respuesta al término de instrucción y a los puntos, usando los datos de las figuras.", "En la sección B, planifica la respuesta del apartado (c) con el organizador de la tabla 5 antes de escribir.", "En el apartado (b), explica causas y consecuencias conectadas, con ejemplos nombrados.", "En el apartado (c), presenta argumentos a favor y en contra desde más de una perspectiva y termina con un juicio fundamentado.", "Autoevalúa su respuesta extendida con la lista de cotejo de la sección 2.6."] } };
