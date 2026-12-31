/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-00",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "0.0<br>INTRODUCCIÓN<br>A SAS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "10th – 2027",
  total_estudiantes: 25,      // para la ruleta y los grupos, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  video: "x_O-zy5X24Q",       // el video del Canva (canal Profe Gomez)
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]]
};

/* Una sola clase de 90 minutos con su actividad incluida, como en el Canva. */
const CLASES = [
  { t: "Introducción a SAS", c: "#006D77", ticket: ["Qué estudia SAS", "Perspectivas", "Sistemas", "Sostenibilidad", "Habilidades", "Evaluación"] }];

/* Actividad y lista de cotejo: texto del Canva. */
const ACT = {
  1: { num: 1, ind: false, rel: 40, min: 3, minT: "cada exposición", ct: "Procesos mentales", t: "explica sobre las características del curso de Sistemas Ambientales y Sociedades a partir de la exposición de un organizador visual de manera grupal.",
    c: ["Percibir y comprender la información de forma clara.", "Identificar las ideas principales.", "Organizar y secuenciar la información.", "Seleccionar un medio de comunicación.", "Explica oralmente."],
    l: ["Comprende y explica las características del curso (interdisciplinariedad, enfoque sistémico, evaluación).", "La información se presenta de manera lógica y secuenciada en el organizador visual (mapa conceptual, infografía, diagrama, etc.).", "El organizador presenta recursos gráficos (íconos, colores, conectores) que facilitan la comprensión.", "Evalúa las implicancias del saber y del quehacer científico y tecnológico."] } };
