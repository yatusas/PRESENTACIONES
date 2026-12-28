/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "8th-t3",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 3<br>ESTRUCTURA<br>CELULAR",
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
  titulo_menu: "Tema 3 · Estructura celular",
  separata: "Separata 3"
};

/* Las clases del tema. Cada una se dicta un día distinto: 30 min de teoría + lectura + actividad formativa + cotejo + metacognición. */
const CLASES = [
  { t: "3.1 La célula procariota", ic: "🦠", c: "#00796B", ini: "s-ini", pts: ["Teoría celular y tamaños", "Bacterias: partes y formas", "Antibióticos y resistencia"], prod: ["🎤", "Presentación oral: bacterias y enfermedades", ""],
    lec: [["#00796B", "La célula procariota", ["¿Qué hace cada parte de la bacteria? (tabla 1)", "¿En qué se diferencian las bacterias grampositivas y las gramnegativas?", "¿Qué bacterias son útiles?"]],
      ["#C62828", "Bacterias y enfermedades", ["¿Qué ayuda a infectar a cada bacteria y qué daño causa? (tabla 2)", "¿Cómo se adquiere y cómo se previene cada enfermedad? (tabla 3)"]],
      ["#5E35B1", "Los antibióticos", ["¿Qué partes de la bacteria atacan?", "¿Qué es la resistencia a los antibióticos?", "¿Cómo usarlos con responsabilidad?"]]],
    ticket: ["Teoría celular y tamaños", "Partes de la bacteria", "Formas de las bacterias", "Bacterias y enfermedades", "Antibióticos y virus", "Resistencia"] },
  { t: "3.2 La célula eucariota", ic: "🔬", c: "#C2410C", ini: "s-ini2", pts: ["Procariota y eucariota", "Célula animal y vegetal", "Teoría endosimbiótica"], prod: ["💬", "Historieta: la teoría endosimbiótica", "una <b>historieta</b> que argumente el origen de las mitocondrias y los cloroplastos."],
    preg: "¿Por qué las mitocondrias se parecen a las bacterias?", prop: "explicar las partes de la <b>célula eucariota</b> y el origen de las <b>mitocondrias</b> y los <b>cloroplastos</b>.",
    rec: [["El ADN de una bacteria está dentro de un núcleo.", "f", "Está en el nucleoide; la bacteria no tiene núcleo."], ["Los ribosomas de las bacterias son más pequeños que los del citoplasma eucariota.", "v", "Son 70S; los del citoplasma eucariota son 80S."], ["El antibiótico elimina al virus de la gripe.", "f", "El virus no es una célula: no tiene pared ni ribosomas."], ["La penicilina impide formar el peptidoglucano de la pared.", "v", "Por eso ataca a la bacteria y no a tus células."], ["Las bacterias resistentes pueden pasar su ventaja a otras.", "v", "Lo hacen mediante los plásmidos."]],
    lec: [["#C2410C", "La célula eucariota", ["¿Qué hace cada parte de la célula eucariota? (tabla 4)", "¿Qué partes solo están en la célula vegetal?", "¿En qué se diferencian la procariota y la eucariota? (tabla 5)"]],
      ["#2E7D32", "La teoría endosimbiótica", ["¿Qué ocurrió primero: la mitocondria o el cloroplasto?", "¿Qué evidencias apoyan la teoría? (tabla 6)", "¿Cómo argumentar en ciencias?", "¿Cómo hacer una historieta?"]]],
    ticket: ["Procariota y eucariota", "Partes de la célula", "Animal y vegetal", "Las organelas en equipo", "Teoría endosimbiótica", "Evidencias"] }];

/* Actividades formativas y listas de cotejo: texto exacto de la separata 3 (la clase 1 usa la 2 y la clase 2 usa la 1). */
const ACT = {
  1: { t: "argumenta la teoría endosimbiótica mediante una historieta que narre el origen de las mitocondrias y los cloroplastos, con creatividad.",
    c: ["Escribe el guion de una historieta de seis a ocho viñetas, en el orden de la figura 7.", "Crea tres personajes: la célula ancestral, la alfaproteobacteria y la cianobacteria.", "Dibuja las viñetas. Rotula el ADN, los ribosomas y las membranas donde corresponda.", "Muestra en los diálogos qué gana cada personaje con la unión.", "Incluye al menos tres evidencias de la tabla 6.", "Al final, escribe un argumento con afirmación, evidencia y razón."],
    l: ["Ordena las etapas del origen de la mitocondria y del cloroplasto.", "Representa a los personajes con las partes propias de cada célula.", "Explica el beneficio que recibe cada uno.", "Incluye al menos tres evidencias correctas de la teoría.", "Escribe un argumento con afirmación, evidencia y razón.", "Usa viñetas, cartelas y globos con creatividad y orden."] },
  2: { t: "explica la relación entre el tipo de bacteria y las enfermedades en los seres humanos mediante una presentación oral, con responsabilidad y compromiso.", min: 5, minT: "cada presentación",
    c: ["En equipo, elijan dos bacterias de distinta forma de la tabla 2.", "Dibujen cada bacteria en el cuaderno, rotulen sus partes y pásenla a una lámina o un papelógrafo.", "Expliquen cómo llega al cuerpo, qué la ayuda a infectar, qué daño causa y cuáles son sus síntomas.", "Comparen las dos: ¿basta la forma para saber qué enfermedad causa una bacteria? Justifiquen.", "Propongan dos medidas de prevención para cada enfermedad.", "Expliquen dónde actúa un antibiótico y por qué no cura la gripe.", "Presenten en 5 minutos. Todos participan."],
    l: ["Identifica la forma y las partes de las dos bacterias.", "Relaciona las características de cada bacteria con el daño que causa.", "Explica el contagio y los síntomas de cada enfermedad.", "Propone medidas de prevención y un uso responsable de los antibióticos.", "Justifica por qué el antibiótico actúa en las bacterias y no en los virus.", "Se expresa con claridad, usa su lámina y respeta el tiempo."] } };
