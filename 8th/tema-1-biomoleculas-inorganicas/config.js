/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "8th-t1",            // guarda los votos y marcas de esta presentación en esta computadora
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 1<br>BIOMOLÉCULAS<br>INORGÁNICAS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "8th – 2027",
  total_estudiantes: 25,      // para «Formar grupos» y la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  /* las 4 preguntas de metacognición de la separata: [ícono, pregunta, inicio de frase, color, etiqueta] */
  metacognicion: [
    ["🧠", "¿Cuáles y cómo aprendí los conceptos clave?", "Aprendí que… y lo aprendí cuando…", "#FF6B6B", "Conceptos"],
    ["🌟", "¿Cuáles y cómo apliqué los atributos del perfil?", "Fui… cuando…", "#9C7BFF", "Perfil"],
    ["🛠️", "¿Cuáles y cómo desarrollé las habilidades de aprendizaje?", "Usé la habilidad de… al…", "#0EA5C6", "Habilidades"],
    ["🌍", "¿Dónde y cómo puedo aplicar lo aprendido?", "Lo puedo aplicar en… para…", "#10B981", "Aplicación"]],
  titulo_menu: "Tema 1 · Biomoléculas inorgánicas",
  separata: "Separata 1"
};

/* Las clases del tema. Cada una se dicta un día distinto: 30 min de teoría + lectura + actividad formativa + cotejo + metacognición.
   rec: repaso de la clase anterior [afirmación, "v" o "f", explicación] · lec: [color, sección, preguntas] · ticket: hasta 6 temas */
const CLASES = [
  { t: "1.1 El agua", ic: "💧", c: "#0277BD", ini: "s-ini", pts: ["La molécula de agua", "Puentes de hidrógeno", "Propiedades y funciones"], prod: ["🧪", "Experimento con agua", ""],
    lec: [["#0277BD", "1.1 El agua", ["¿Por qué debemos hidratarnos?", "¿Cómo es la molécula de agua?", "¿Qué causa cada propiedad del agua?", "¿Qué funciones cumple el agua en los seres vivos?"]]],
    ticket: ["La molécula polar", "Puentes de hidrógeno", "Propiedades del agua", "Funciones del agua", "Diseño del experimento"] },
  { t: "1.2 Los minerales", ic: "🧂", c: "#D84315", ini: "s-ini2", pts: ["Formas de las sales", "Minerales esenciales", "La anemia"], prod: ["🍽️", "Menú rico en minerales", "un <b>menú</b> con alimentos ricos en minerales esenciales."],
    preg: "¿Qué relación hay entre la falta de hierro y el cansancio de Diego?", prop: "explicar la <b>función de los minerales</b> en el cuerpo, valorando una alimentación saludable.",
    rec: [["El oxígeno del agua tiene carga parcial positiva.", "f", "Es negativa (δ−); los hidrógenos tienen carga parcial positiva (δ+)."], ["El agua es una molécula polar.", "v", "Tiene dos polos."], ["Los puentes de hidrógeno unen una molécula de agua con otra.", "v", "El hidrógeno de una atrae al oxígeno de la otra."], ["El agua disuelve las grasas.", "f", "Disuelve sales, azúcares y otras sustancias polares."], ["El sudor enfría la piel porque, al evaporarse, absorbe mucho calor.", "v", "Es el alto calor de vaporización del agua."]],
    lec: [["#D84315", "1.2 Los minerales", ["¿Qué son los minerales?", "¿Cómo se presentan las sales minerales?", "¿Por qué cansa la anemia?", "¿Cómo calcular el aporte de tu menú?", "¿Cómo armar un menú balanceado?"]]],
    ticket: ["Formas de las sales minerales", "Minerales esenciales", "Hierro y anemia", "Cálculo del menú"] },
  { t: "1.3 Los gases", ic: "💨", c: "#2E7D32", ini: "s-ini3", pts: ["Oxígeno y dióxido de carbono", "Respiración y fotosíntesis", "La levadura"], prod: ["📝", "Informe con levadura", "un experimento con <b>levadura</b> y tu <b>informe</b>."],
    preg: "¿Qué gas hace crecer la masa del pan y cómo se produce?", prop: "explicar el <b>intercambio de oxígeno y dióxido de carbono</b> en los seres vivos.",
    rec: [["El cuerpo puede fabricar los minerales.", "f", "Los obtenemos del agua y de los alimentos."], ["El hierro forma la hemoglobina, que lleva el oxígeno.", "v", "Si falta hierro, llega menos oxígeno a las células."], ["Si falta calcio, los huesos se debilitan.", "v", "El calcio forma huesos y dientes."], ["Los oligoelementos se necesitan en grandes cantidades.", "f", "Se necesitan en cantidades muy pequeñas."], ["Con anemia, las células obtienen menos energía.", "v", "Les llega menos oxígeno."]],
    lec: [["#2E7D32", "1.3 Los gases", ["¿Cómo viajan el oxígeno y el dióxido de carbono?", "¿En qué se diferencian la respiración celular y la fotosíntesis?", "La levadura: ¿respira o fermenta?", "¿Cómo reconocer las variables?", "¿Cómo redactar el informe?"]]],
    ticket: ["Oxígeno y dióxido de carbono", "Respiración y fotosíntesis", "La levadura y la fermentación", "Las variables", "Tabla y gráfico"] }];

