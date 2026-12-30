/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-63",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "TEMA 6.3<br>MITIGACIÓN<br>Y ADAPTACIÓN",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "11th – 2027",
  total_estudiantes: 25,      // para la ruleta y los grupos, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  separata: "Separata 6.3"
};

/* Una sola clase de 90 minutos con su actividad incluida, como en el Canva. */
const CLASES = [
  { t: "Mitigación y adaptación", c: "#35478C",
    lec: [["#35478C", "Acción global", ["¿Por qué la salida de EE. UU. golpeó al Protocolo de Kioto?", "¿A qué llaman algunos «colonialismo verde»?", "¿Por qué los MDL no llegaron a los países más pobres?"]],
      ["#1B7F5C", "Energía y CO₂", ["¿Por qué se estancó el proyecto DESERTEC?", "¿Qué problema tiene la energía que se produce lejos de las ciudades?", "¿Cómo ayudan las ballenas a retirar carbono?"]],
      ["#A8326E", "Adaptación", ["¿Por qué Indonesia traslada su capital?", "¿Por qué muchos políticos prefieren el corto plazo?", "¿Qué enfermedades podrían llegar a más lugares?"]]],
    ticket: ["Acuerdos del clima", "Precio al carbono", "Descarbonización", "Mitigación", "Adaptación", "NAPA"] }];

/* Actividad y lista de cotejo: texto del Canva y de la separata 6.3. */
const ACT = {
  1: { num: 1, ind: false, rel: 30, ct: "Procesos mentales", t: "explica sobre la mitigación y adaptación del cambio climático para conocer las perspectivas y acciones de la comunidad escolar a partir de la elaboración de una encuesta y análisis de datos de manera grupal mostrando interés.",
    c: ["Percibir y comprender el objetivo.", "Identificar las preguntas para conocer las perspectivas y acciones de la comunidad escolar sobre la mitigación y adaptación.", "Organizar las preguntas y elaborar una encuesta.", "Selecciona un análisis estadístico para representar los resultados.", "Explica a través de una exposición oral."],
    l: ["Elabora una encuesta con al menos cinco preguntas relacionadas con perspectivas y acciones de mitigación y adaptación en la comunidad escolar.", "Aplica la encuesta a una muestra representativa de la comunidad escolar (mínimo 10 encuestados).", "Selecciona un análisis estadístico (ej.: gráfico de barras, porcentajes, frecuencia) para representar los resultados obtenidos.", "Presenta los resultados de la encuesta en gráficos o tablas claras.", "Expone oralmente los hallazgos, incluyendo las perspectivas de la comunidad y las acciones identificadas."] } };
