/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "9th-t4",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 4<br>ÁCIDOS NUCLEICOS",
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
  titulo_menu: "Tema 4 · Ácidos nucleicos",
  separata: "Separata 4"
};

/* Las clases del tema. La separata 4 tiene una sola actividad (la ficha de seis ejercicios): se reparte en las dos clases. */
const CLASES = [
  { t: "4.1 ADN", ic: "🧬", c: "#00796B", ini: "s-ini", pts: ["El nucleótido y sus partes", "Las cinco bases nitrogenadas", "La doble hélice y sus parejas"], prod: ["🧬", "Ficha: ejercicios 1 al 4", ""],
    lec: [["#00796B", "El nucleótido", ["¿A qué carbono se une el fosfato? ¿Y la base? (figura 1)", "¿Cómo se llama el azúcar del ADN? ¿Y el del ARN?"]],
      ["#1565C0", "Las bases", ["¿Qué diferencia a las purinas de las pirimidinas? (figura 2)", "¿Qué base está solo en el ADN y cuál solo en el ARN? (tabla 1)"]],
      ["#6A1B9A", "El ADN", ["¿Qué significa que las cadenas sean antiparalelas? (figura 3)", "¿Cómo se calculan los puentes de hidrógeno? (tabla 2)", "Si un ADN tiene 30 % de A, ¿cuánto tiene de las demás bases?"]]],
    ticket: ["Partes del nucleótido", "ADN o ARN: el azúcar", "Purinas y pirimidinas", "Doble hélice", "Bases complementarias", "Porcentajes"] },
  { t: "4.2 ARN y código genético", ic: "🔎", c: "#AD1457", ini: "s-ini2", pts: ["El ARN, copia de trabajo", "Del ADN a la proteína", "Cuando cambia una letra"], prod: ["🔎", "Ficha: ejercicios 5, 6 y pregunta reto", "los <b>ejercicios 5 y 6</b> de tu ficha y la <b>pregunta reto</b>."],
    preg: "¿Cómo puede una sola letra causar una enfermedad?", prop: "explicar el paso del <b>ADN a la proteína</b> con la tabla del <b>código genético</b>.",
    rec: [["Un nucleótido tiene un fosfato, un azúcar y una base nitrogenada.", "v", "Son sus tres partes."], ["El azúcar del ADN es la ribosa.", "f", "Es la desoxirribosa. La ribosa es la del ARN."], ["Las purinas tienen dos anillos.", "v", "Son la adenina y la guanina. Las pirimidinas tienen uno."], ["En el ADN, la adenina se une con la citosina.", "f", "Se une con la timina: A–T y C–G."], ["Las dos cadenas del ADN van en sentidos opuestos.", "v", "Por eso son antiparalelas."]],
    lec: [["#AD1457", "El ARN", ["¿En qué se diferencian el ADN y el ARN? (tabla 3)", "¿Qué hace cada tipo de ARN?"]],
      ["#00796B", "Del ADN a la proteína", ["¿Qué ocurre en la transcripción y qué en la traducción? (figura 4)", "¿Cómo se busca un codón? (tabla 4)", "¿Qué codones indican alto?"]],
      ["#6A1B9A", "Una letra distinta", ["¿Qué puede pasar cuando cambia una base? (tabla 5)", "¿Qué beneficios y qué riesgos tiene la biotecnología del ADN?"]]],
    ticket: ["Diferencias ADN y ARN", "Tipos de ARN", "Transcripción", "Traducción y tabla", "Mutaciones", "Biotecnología"] }];

/* Actividad formativa y lista de cotejo: texto exacto de la separata 4. «hoy» indica qué parte toca en cada clase. */
const A1 = { num: 1, t: "explica la estructura de un nucleótido y la clasificación de bases nitrogenadas mediante el desarrollo de una ficha de ejercicios de aminoácidos y complementariedad.",
  c: ["Resuelve en orden los seis ejercicios de la ficha.", "Copia las secuencias y muestra cómo llegaste a cada respuesta.", "Usa la tabla 4 (código genético) en los ejercicios 5 y 6."],
  l: ["Rotula el fosfato, el azúcar y la base de los dos nucleótidos.", "Diferencia el nucleótido del ADN y el del ARN por su azúcar.", "Clasifica las cinco bases en purinas y pirimidinas.", "Escribe la cadena complementaria y calcula sus puentes de hidrógeno.", "Calcula los porcentajes de las bases y los justifica.", "Obtiene el ARN mensajero a partir de la cadena molde.", "Usa la tabla del código genético para escribir los aminoácidos.", "Explica cómo el cambio de una base modifica la hemoglobina y la salud."] };
const ACT = {
  "1a": { ...A1, hoy: "Clase 1: resuelve los ejercicios 1, 2, 3 y 4.", l: A1.l.slice(0, 5), cot: "avance de la clase 1" },
  "1b": { ...A1, hoy: "Clase 2: resuelve los ejercicios 5 y 6, con la pregunta reto." } };
