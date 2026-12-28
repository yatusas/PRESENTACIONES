/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "8th-t2",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 2<br>BIOMOLÉCULAS<br>ORGÁNICAS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "8th – 2027",
  total_estudiantes: 25,      // para «Formar grupos» y la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [
    ["🧠", "¿Cuáles y cómo aprendí los conceptos clave?", "Aprendí que… y lo aprendí cuando…", "#FF6B6B", "Conceptos"],
    ["🌟", "¿Cuáles y cómo apliqué los atributos del perfil?", "Fui… cuando…", "#9C7BFF", "Perfil"],
    ["🛠️", "¿Cuáles y cómo desarrollé las habilidades de aprendizaje?", "Usé la habilidad de… al…", "#0EA5C6", "Habilidades"],
    ["🌍", "¿Dónde y cómo puedo aplicar lo aprendido?", "Lo puedo aplicar en… para…", "#10B981", "Aplicación"]],
  titulo_menu: "Tema 2 · Biomoléculas orgánicas",
  separata: "Separata 2"
};

/* Las clases del tema. Cada una se dicta un día distinto: 30 min de teoría + lectura + actividad formativa + cotejo + metacognición. */
const CLASES = [
  { t: "Glúcidos, lípidos y proteínas", ic: "🍽️", c: "#C2185B", ini: "s-ini", pts: ["2.1 Los glúcidos", "2.2 Los lípidos", "2.3 Las proteínas"], prod: ["📊", "Tabla comparativa de una carta de menús", ""],
    lec: [["#C77700", "2.1 Los glúcidos", ["¿Qué tipos de glúcidos hay según su número de unidades?", "¿Dónde están y qué función cumplen?", "¿Por qué la fibra es importante?"]],
      ["#00897B", "2.2 Los lípidos", ["¿Por qué los lípidos no se disuelven en agua?", "¿Qué tipos de lípidos hay y para qué sirven?", "¿Grasas saturadas o insaturadas?"]],
      ["#C2185B", "2.3 Las proteínas", ["¿Cómo se forma una proteína?", "¿Qué biomolécula predomina en cada alimento?", "¿Cómo analizar un plato?", "¿Cuándo un plato está balanceado?"]]],
    ticket: ["Los glúcidos", "Los lípidos", "Grasas saturadas e insaturadas", "Las proteínas", "Cálculo de un plato"] },
  { t: "2.4 Los ácidos nucleicos", ic: "🧬", c: "#5E35B1", ini: "s-ini2", pts: ["El nucleótido", "ADN y ARN", "Del ADN a la proteína"], prod: ["🗺️", "Mapa conceptual del ADN y el ARN", "en grupo, un <b>mapa conceptual</b> sobre el ADN y el ARN."],
    preg: "¿Cómo participa el ADN en la formación de tus proteínas?", prop: "explicar cómo los <b>ácidos nucleicos</b> guardan y transmiten la información genética.",
    rec: [["Un gramo de lípidos da más energía que un gramo de glúcidos.", "v", "Son 9 kcal frente a 4 kcal."], ["Las grasas saturadas suelen ser líquidas.", "f", "Suelen ser sólidas; las insaturadas suelen ser líquidas."], ["Las proteínas son cadenas de aminoácidos.", "v", "Se pliegan y toman una forma que les permite cumplir su función."], ["El almidón guarda glucosa en las plantas.", "v", "En los animales, la guarda el glucógeno."], ["En el plato saludable, las verduras ocupan un cuarto.", "f", "Ocupan la mitad del plato."]],
    lec: [["#5E35B1", "2.4 Los ácidos nucleicos", ["¿Qué partes tiene un nucleótido?", "¿En qué se diferencian el ADN y el ARN?", "¿Cómo se transmite la información genética?", "¿Para qué usamos el ADN?", "¿Cómo hacer un mapa conceptual?"]]],
    ticket: ["El nucleótido", "La doble hélice", "ADN y ARN", "Replicación y transcripción", "Del ADN a la proteína"] }];


/* Actividades formativas y listas de cotejo: texto exacto de la separata 2. */
const ACT = {
  1: { t: "analiza la presencia de glúcidos, lípidos y proteínas en los alimentos mediante una tabla comparativa de los platos de una carta de menús, con responsabilidad y compromiso.",
    c: ["Elige tres platos de la carta (tabla 6): una entrada y dos segundos.", "Clasifica sus ingredientes según la biomolécula que predomina. Usa la tabla 5.", "Elabora una tabla comparativa con los gramos en la porción y el porcentaje de energía de las proteínas, los lípidos y los glúcidos.", "Explica para qué usa el cuerpo cada biomolécula.", "Indica qué plato es el más balanceado y propón una mejora para otro."],
    l: ["Clasifica los ingredientes según la biomolécula que predomina.", "Calcula correctamente los gramos de cada biomolécula en la porción.", "Calcula el porcentaje de energía de cada biomolécula.", "Compara los platos en una tabla ordenada, con título y unidades.", "Explica la función de los glúcidos, los lípidos y las proteínas.", "Propone y justifica una mejora para un plato."] },
  2: { t: "comprende el papel de los ácidos nucleicos en la transmisión de la información genética mediante la elaboración grupal de un mapa conceptual, con respeto y trabajo colaborativo.", min: 5, minT: "explicación de cada grupo",
    c: ["Hagan una lista de al menos diez conceptos de la sección 2.4.", "Ordénenlos del más general al más específico.", "Unan los conceptos con flechas y palabras de enlace.", "Incluyan las diferencias entre el ADN y el ARN, y el camino del ADN a la proteína.", "Agreguen un uso del ADN en la medicina, la investigación forense o la agricultura.", "Expliquen su mapa al aula en 5 minutos."],
    l: ["Incluye al menos diez conceptos, ordenados del más general al más específico.", "Las palabras de enlace forman oraciones con sentido.", "Compara el azúcar, las bases, la estructura y la función del ADN y del ARN.", "Relaciona la replicación, la transcripción y la traducción con la información genética.", "Incluye un uso del ADN y explica su importancia.", "Todos los integrantes participan y se escuchan con respeto."] } };
