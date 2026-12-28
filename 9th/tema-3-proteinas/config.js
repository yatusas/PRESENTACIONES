/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "9th-t3",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 3<br>PROTEÍNAS",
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
  titulo_menu: "Tema 3 · Proteínas",
  separata: "Separata 3"
};

/* Las clases del tema. La separata 3 tiene una sola actividad (el cuestionario): se reparte en las dos clases. */
const CLASES = [
  { t: "3.1 Estructura química y el aminoácido", ic: "🧬", c: "#3949AB", ini: "s-ini", pts: ["Qué hacen las proteínas", "De la cadena a la forma", "Partes del aminoácido y grupo R"], prod: ["📝", "Cuestionario: las cuatro primeras preguntas", ""],
    lec: [["#3949AB", "Las proteínas", ["¿Qué funciones cumplen? (tabla 1)", "¿Cuántas cadenas tienen la insulina y la hemoglobina?", "¿Qué cambia y qué se conserva cuando una proteína se desnaturaliza?"]],
      ["#1565C0", "El aminoácido", ["¿Cuál es la función de cada parte? (tabla 2)", "¿Qué les suele pasar al amino y al carboxilo dentro de la célula?"]],
      ["#C2410C", "El grupo R", ["¿Qué tienen en común los ocho aminoácidos de la figura 3?", "¿Qué tipos de grupo R hay? (tabla 3)"]]],
    ticket: ["Funciones de las proteínas", "Forma de una proteína", "Desnaturalización", "Partes del aminoácido", "Grupo R", "Elaborar preguntas"] },
  { t: "3.2 Enlace peptídico y aminoácidos esenciales", ic: "🔗", c: "#C2410C", ini: "s-ini2", pts: ["Cómo se unen los aminoácidos", "Por qué hay tantas proteínas", "Aminoácidos en tus alimentos"], prod: ["🥣", "Cuestionario completo y pregunta reto", "las <b>cuatro preguntas</b> que faltan de tu cuestionario y la <b>pregunta reto</b>."],
    preg: "¿Cómo pueden solo veinte aminoácidos formar miles de proteínas?", prop: "explicar cómo se forma el <b>enlace peptídico</b> y por qué necesitamos <b>aminoácidos esenciales</b>.",
    rec: [["Las proteínas tienen nitrógeno.", "v", "El nitrógeno las distingue de los azúcares y las grasas."], ["Al desnaturalizarse, una proteína cambia el orden de sus aminoácidos.", "f", "Pierde su forma, pero conserva el orden."], ["El carbono central de un aminoácido está unido a cuatro grupos.", "v", "Amino, carboxilo, hidrógeno y grupo R."], ["El grupo carboxilo cambia en cada aminoácido.", "f", "Lo que cambia es el grupo R."], ["Un grupo R apolar rechaza el agua.", "v", "Es hidrofóbico."]],
    lec: [["#C2410C", "El enlace peptídico", ["¿Qué aporta cada aminoácido para formar el agua? (figura 4)", "¿Qué hace la pepsina en la digestión?"]],
      ["#3949AB", "Tantas proteínas", ["¿A qué se parecen los aminoácidos?", "¿Cuántas cadenas de tres se pueden formar?"]],
      ["#2E7D32", "Aminoácidos esenciales", ["¿Cuáles son los nueve?", "¿Qué aporta cada alimento? (tabla 4)", "¿Qué se sabe de los batidos de proteínas?"]]],
    ticket: ["Por qué se pliega", "Enlace peptídico", "Hidrólisis y digestión", "Tantas proteínas", "Aminoácidos esenciales", "Alimentos y batidos"] }];

/* Actividad formativa y lista de cotejo: texto exacto de la separata 3. «hoy» indica qué parte toca en cada clase. */
const A1 = { num: 1, t: "explica la estructura de un aminoácido, a partir de la elaboración y desarrollo de un cuestionario de manera personal.",
  c: ["Elabora un cuestionario de ocho preguntas: dos sobre las partes del aminoácido, dos sobre el grupo R, dos sobre el enlace peptídico y dos sobre los aminoácidos esenciales.", "Usa al menos una vez cada verbo de la tabla 5.", "Incluye una pregunta que compare dos aminoácidos de la figura 3.", "Desarrolla todas tus preguntas con respuestas completas.", "Acompaña una respuesta con el dibujo rotulado de un aminoácido, y otra con la formación de un dipéptido.", "Agrega al final la pregunta reto y respóndela en tres a cinco líneas."],
  l: ["Elabora ocho preguntas claras, dos por cada subtema.", "Usa los cuatro verbos y ordena las preguntas de lo simple a lo complejo.", "Rotula las cinco partes de un aminoácido.", "Compara dos aminoácidos y relaciona su grupo R con sus propiedades.", "Representa el enlace peptídico y la molécula de agua que sale.", "Explica por qué necesitamos aminoácidos esenciales.", "Responde con ideas completas y correctas.", "Justifica su recomendación al equipo con alimentos que se complementan."] };
const ACT = {
  "1a": { ...A1, hoy: "Clase 1: haz cuatro preguntas, dos sobre las partes del aminoácido y dos sobre el grupo R.", l: [A1.l[2], A1.l[3], A1.l[6]], cot: "avance de la clase 1" },
  "1b": { ...A1, hoy: "Clase 2: completa las cuatro que faltan y la pregunta reto." } };
