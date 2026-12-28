/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "9th-t1",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 1<br>GLÚCIDOS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "9th – 2027",
  total_estudiantes: 25,      // para «Formar grupos» y la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [
    ["🧠", "¿Cuáles y cómo aprendí los conceptos clave?", "Aprendí que… y lo aprendí cuando…", "#FF6B6B", "Conceptos"],
    ["🌟", "¿Cuáles y cómo apliqué los atributos del perfil?", "Fui… cuando…", "#9C7BFF", "Perfil"],
    ["🛠️", "¿Cuáles y cómo desarrollé las habilidades de aprendizaje?", "Usé la habilidad de… al…", "#0EA5C6", "Habilidades"],
    ["🌍", "¿Dónde y cómo puedo aplicar lo aprendido?", "Lo puedo aplicar en… para…", "#10B981", "Aplicación"]],
  titulo_menu: "Tema 1 · Glúcidos",
  separata: "Separata 1"
};

/* Las clases del tema. Cada una se dicta un día distinto: 30 min de teoría + lectura + actividad formativa + cotejo + metacognición. */
const CLASES = [
  { t: "1.1 Reacciones químicas", ic: "🍞", c: "#B45309", ini: "s-ini", pts: ["Los glúcidos y sus tipos", "Condensación e hidrólisis", "Almidón, glucógeno y celulosa"], prod: ["📋", "Tabla comparativa: condensación e hidrólisis", ""],
    lec: [["#B45309", "Los glúcidos", ["¿En qué se diferencian los monosacáridos, los disacáridos y los polisacáridos? (tabla 1)", "¿Qué forma, dónde está y qué enzima separa cada disacárido? (tabla 2)", "¿Qué significa «α-1,4»?"]],
      ["#00796B", "Las dos reacciones", ["¿Qué pasa con el agua en cada reacción?", "¿Qué pasa con la energía en cada reacción?", "¿Qué ocurre en cada situación cotidiana? (tabla 4)"]],
      ["#6A1B9A", "Los polisacáridos", ["¿Cómo es la forma de cada uno y para qué sirve? (tabla 3)", "¿Por qué una célula no guarda mucha glucosa suelta?", "¿Por qué se biodegrada una bandeja hecha de almidón?"]]],
    ticket: ["Tipos de glúcidos", "Condensación", "Hidrólisis", "Disacáridos", "Energía de las reacciones", "Polisacáridos"] },
  { t: "1.2 Glicoproteínas y reconocimiento celular", ic: "🛡️", c: "#C2185B", ini: "s-ini2", pts: ["Partes de la membrana", "Grupos sanguíneos ABO", "Virus de la gripe y fármacos"], prod: ["💊", "Membrana rotulada y propuesta de un fármaco antiviral", "una <b>membrana rotulada</b> y la <b>propuesta de un fármaco antiviral</b> que impida la unión del virus."],
    preg: "¿Para qué tienen glúcidos en su superficie nuestras células?", prop: "explicar el papel de las <b>glicoproteínas</b> y los <b>glicolípidos</b> en el <b>reconocimiento celular</b>.",
    rec: [["En la condensación se unen dos monosacáridos y se libera una molécula de agua.", "v", "Entre ambos queda un oxígeno: es el enlace glucosídico."], ["En la hidrólisis se forma un enlace glucosídico.", "f", "Al contrario: una molécula de agua rompe el enlace glucosídico."], ["La sacarosa está formada por glucosa y fructosa.", "v", "Está en la caña de azúcar y en las frutas."], ["La celulosa es la reserva de glucosa de los animales.", "f", "Es el glucógeno. La celulosa da firmeza a la pared celular vegetal."], ["Tu amilasa rompe los enlaces alfa del almidón, pero no los beta de la celulosa.", "v", "Por eso la celulosa pasa por el intestino como fibra."]],
    lec: [["#C2185B", "La membrana y sus etiquetas", ["¿Cómo se reconoce cada parte de la membrana? (tabla 5)", "¿Qué permite el reconocimiento celular?", "¿Qué es un antígeno y qué es un anticuerpo?"]],
      ["#1565C0", "Los grupos sanguíneos", ["¿Qué glúcido distingue al grupo A del grupo B? (tabla 6)", "¿Qué ocurre si alguien del grupo B recibe sangre A?"]],
      ["#6A1B9A", "La gripe y los fármacos", ["¿Qué hacen la hemaglutinina y la neuraminidasa?", "¿Cómo actúa el oseltamivir? (tabla 7)", "¿Qué otras opciones hay para impedir la unión del virus?", "¿Cómo sustentar una propuesta?"]]],
    ticket: ["Partes de la membrana", "Reconocimiento celular", "Grupos sanguíneos", "Infección del virus", "Fármaco antiviral", "Sustentar una propuesta"] }];

/* Actividades formativas y listas de cotejo: texto exacto de la separata 1. */
const ACT = {
  1: { t: "explica los procesos de hidrólisis y condensación en glúcidos a partir de la elaboración de una tabla comparativa de ejemplos de manera personal.",
    c: ["Elabora una tabla que compare ambas reacciones con estos criterios: unidades, agua, enlace glucosídico y energía.", "Elige cuatro situaciones de la tabla 4: dos de condensación y dos de hidrólisis. Incluye un disacárido y un polisacárido.", "Haz un dibujo sencillo de cada situación y escribe su reacción con palabras.", "Calcula cuántas moléculas de agua se liberan al formar una cadena de 10 glucosas. Justifica.", "Explica por qué estas reacciones son importantes para guardar energía y para la digestión."],
    l: ["Compara las dos reacciones con los cuatro criterios.", "Clasifica correctamente dos ejemplos de condensación y dos de hidrólisis.", "Escribe los reactivos y los productos de cada reacción, incluida el agua.", "Cada ejemplo tiene un dibujo que representa la situación.", "Calcula y justifica las moléculas de agua que se liberan.", "Relaciona las reacciones con la reserva de energía y la digestión."] },
  2: { t: "explica el rol de las glicoproteínas y glicolípidos en el reconocimiento celular a partir del rotulado de una membrana y la propuesta de un fármaco antiviral (conceptualmente) de manera personal.",
    c: ["Dibuja la membrana de la figura 4 y rotula sus seis partes con ayuda de la tabla 5.", "Indica qué lado es el externo y cómo lo reconociste.", "Explica, con el ejemplo de los grupos sanguíneos, para qué sirven los glúcidos de la superficie.", "Propón un fármaco que impida la unión del virus de la gripe a la célula. Dibuja cómo actúa.", "Completa su ficha con las preguntas de la tabla 7.", "Sustenta tu propuesta en un párrafo de tres a cinco líneas. Incluye una ventaja y un riesgo o límite."],
    l: ["Rotula correctamente las seis partes de la membrana.", "Reconoce el lado externo por la presencia de glúcidos.", "Explica el reconocimiento celular con el ejemplo de los grupos sanguíneos.", "Propone un fármaco con una diana relacionada con la unión del virus.", "Dibuja y explica cómo encaja el fármaco y qué impide.", "Sustenta su propuesta con una ventaja y un riesgo o límite."] } };
