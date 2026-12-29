/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-51",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · FEBRERO",
  tema_html: "TEMA 5.1<br>SUELO",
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
  titulo_menu: "Tema 5.1 · Suelo",
  separata: "Separata 5.1"
};

/* Las tres clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "Sistema, composición y perfil", ic: "🌱", c: "#8D4A1C", ini: "s-ini", pts: ["El suelo, un sistema abierto", "De qué está hecho", "Cómo se forma su perfil"], prod: ["📏", "Línea del tiempo", ""],
    lec: [["#8D4A1C", "Sistema del suelo", ["¿Por qué el suelo es un sistema abierto? (figura 1)", "¿Qué es un pedón? (figura 2)", "¿Cómo protege el suelo a los nutrientes de la volatilización?"]],
      ["#1565C0", "Composición", ["¿Por qué es importante la materia orgánica? Ubica las seis razones.", "¿Cuáles son los tres estados del agua en el suelo?", "¿En qué se diferencian los microporos de los macroporos?"]],
      ["#B26A00", "Perfil", ["¿Qué procesos de transferencia forman los horizontes?", "¿Qué cambia entre la capa superior y las inferiores?"]]],
    ticket: ["Sistema abierto", "Suelo y otros sistemas", "Composición", "Materia orgánica", "Formación del suelo", "Horizontes"] },
  { t: "Entradas, salidas y cambios", ic: "🌧️", c: "#00707F", ini: "s-ini2", pts: ["Qué entra y qué sale", "Qué se mueve por dentro", "Qué se transforma"], prod: ["📋", "Tabla de la erosión hídrica y eólica", "una <b>tabla</b> con las entradas, las salidas y los factores de la erosión <b>hídrica</b>, <b>eólica</b> y de ambas."],
    preg: "¿Por qué el viento pudo llevarse el suelo de las Grandes Llanuras?", prop: "explicar las <b>entradas</b>, <b>salidas</b>, <b>transferencias</b> y <b>transformaciones</b> del suelo.",
    rec: [["El suelo es un sistema abierto porque entran y salen energía y materia.", "v", "Por eso, si cambia una entrada, cambia el suelo."], ["El suelo está formado solo por minerales.", "f", "También tiene materia orgánica, agua y aire."], ["El humus es la materia orgánica resistente a seguir descomponiéndose.", "v", "Los restos en descomposición forman la hojarasca."], ["Cuando el agua llena los poros, hay más aire en el suelo.", "f", "Agua y aire comparten los poros: a más agua, menos aire."], ["En el horizonte B se acumula lo que baja de las capas superiores.", "v", "Es el horizonte iluvial o de acumulación."]],
    lec: [["#8A5A00", "Entradas", ["¿Cómo se relacionan las capas de hojarasca, fermentación y humus? (figura 4)", "¿Qué diferencia a los minerales primarios de los secundarios? (tabla 2)", "¿Cómo se forma la salinización? (figura 5)"]],
      ["#B5471B", "Salidas", ["¿Qué efectos tiene la erosión hídrica?", "¿Cómo reducen la erosión las terrazas? (figura 6)", "¿Qué elementos requieren las plantas? (tabla 3)"]],
      ["#00707F", "Por dentro", ["¿En qué se diferencian la infiltración y la percolación?", "¿Cómo cambian el CO₂ y el O₂ con la profundidad? (tabla 4)", "¿Qué características tiene la meteorización?"]]],
    ticket: ["Entradas naturales", "Entradas antropogénicas", "Salidas", "Erosión", "Transferencias", "Transformaciones"] },
  { t: "Diagramas, vida, textura y carbono", ic: "🌾", c: "#3E7B1F", ini: "s-ini3", pts: ["Diagramas de sistemas", "Suelo, plantas y biodiversidad", "Textura y carbono"], prod: ["🔁", "Diagrama de sistemas", "un <b>diagrama de sistemas</b> del suelo con sus entradas, salidas, almacenamientos y flujos."],
    preg: "¿Cómo pierde un suelo su materia orgánica, su fertilidad y su carbono?", prop: "explicar por qué el suelo es la base de los ecosistemas terrestres: sostiene <b>plantas</b>, <b>biodiversidad</b>, <b>reciclaje</b> y <b>carbono</b>.",
    rec: [["El compost y los fertilizantes son entradas antropogénicas.", "v", "Las agregamos las personas."], ["En la suspensión, el viento arrastra las partículas más gruesas.", "f", "Lleva las más finas, menores de 0,05 mm, a grandes distancias."], ["La infiltración es la entrada del agua en el suelo.", "v", "La percolación es su bajada hacia la roca madre."], ["La lixiviación agrega nutrientes a la superficie del suelo.", "f", "El agua que baja se lleva los nutrientes solubles."], ["En la salinización, el agua se evapora y deja sales.", "v", "La costra salina puede ser tóxica para las plantas."]],
    lec: [["#3E7B1F", "Suelo y plantas", ["¿Qué puede restringir el crecimiento de las raíces? (tabla 5)", "¿Por qué importa la profundidad a la que queda una semilla?", "¿Por qué el suelo es la base de los ecosistemas terrestres?"]],
      ["#B26A00", "Vida y reciclaje", ["¿Qué grupo de microorganismos es el más abundante? (tabla 6)", "¿Qué organismos son heterótrofos y cuáles autótrofos?", "¿Qué son las sustancias húmicas?"]],
      ["#5D4037", "Textura y carbono", ["¿Qué tamaño de poro permite crecer a las raíces y cuál almacena agua?", "¿Por qué es difícil labrar un suelo con mucha arcilla?", "¿Dónde está el mayor almacén de carbono? (figura 13)"]]],
    ticket: ["Diagramas de sistemas", "Suelo y plantas", "Biodiversidad", "Reciclaje", "Textura", "Carbono"] }];

/* Actividades y listas de cotejo. 1 y 2: Canva y separata 5.1 (mismo texto). 3: Canva. */
const PASOS = ["Percibir y comprender la información de forma clara.", "Identificar las ideas principales.", "Organizar y secuenciar la información.", "Seleccionar un medio de comunicación.", "Explicar."];
const ACT = {
  1: { num: 1, ind: true, rel: 29, ct: "Procesos mentales", t: "explica sobre la formación y perfil del suelo a través de una línea del tiempo de manera personal mostrando compromiso.",
    c: PASOS.map((p, i) => i === 3 ? "Seleccionar un medio de comunicación (usar una hoja) de manera personal." : p),
    l: ["La línea del tiempo muestra las etapas de formación del suelo en orden secuencial.", "Explica el concepto de perfil del suelo y sus horizontes.", "El trabajo refleja comprensión clara de los procesos involucrados.", "La presentación es ordenada y se entrega con compromiso."] },
  2: { num: 2, ind: true, rel: 35, ct: "Procesos mentales", t: "explica sobre las entradas y salidas, factores que influyen en las erosiones hídricas, eólicas y ambas a partir de una tabla de manera personal mostrando interés.", c: PASOS,
    l: ["La tabla identifica claramente entradas y salidas para cada tipo de erosión.", "Incluye al menos tres factores que influyen en cada tipo de erosión.", "La información se presenta de forma organizada y comprensible.", "Muestra interés y claridad en la explicación."] },
  3: { num: 3, ind: true, rel: 34, ct: "Procesos mentales", t: "explica sobre las características de un sistema edáfico, las entradas y salidas a partir de la elaboración de un diagrama de sistemas de manera personal mostrando responsabilidad.", c: PASOS,
    l: ["Explica con claridad las características del sistema edáfico (componentes bióticos, abióticos, flujos).", "Identifica al menos cuatro componentes clave del suelo (ej.: materia orgánica, minerales, agua, aire, organismos).", "Organiza la información de manera lógica, mostrando relaciones entre componentes y flujos de materia/energía.", "El diagrama es claro, utiliza símbolos, flechas y etiquetas para representar entradas, salidas, almacenamientos y flujos.", "Explica el diagrama con sus propias palabras, demostrando comprensión del sistema edáfico.", "Entrega el trabajo en el plazo establecido, con limpieza y esfuerzo evidente."] } };
