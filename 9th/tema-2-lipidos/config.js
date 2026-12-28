/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "9th-t2",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "PRIMER TRIMESTRE · BIOLOGÍA",
  tema_html: "TEMA 2<br>LÍPIDOS",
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
  titulo_menu: "Tema 2 · Lípidos",
  separata: "Separata 2"
};

/* Las clases del tema. Cada una se dicta un día distinto: 30 min de teoría + lectura + actividad formativa + cotejo + metacognición. */
const CLASES = [
  { t: "2.1 Propiedades de los lípidos", ic: "💧", c: "#00838F", ini: "s-ini", pts: ["El agua y el aceite", "Cinco propiedades", "Tres tipos de lípidos"], prod: ["🗺️", "Organizador visual: propiedades y tipos", ""],
    lec: [["#00838F", "Las propiedades", ["¿A qué se debe cada propiedad y para qué sirve? (tabla 1)", "¿Qué significan «hidrofóbica» e «hidrofílica»?"]],
      ["#C2410C", "Los tipos de lípidos", ["¿Cuál es la estructura y la función de cada tipo? (tabla 2)", "¿En qué alimentos está cada uno?", "¿Dónde hay colesterol y quién más lo fabrica?"]],
      ["#6A1B9A", "El organizador visual", ["¿Qué va en el centro, en las ramas y en los detalles?", "¿Qué palabras de enlace puedes usar?"]]],
    ticket: ["Propiedades de los lípidos", "Hidrofóbico e hidrofílico", "Triglicéridos", "Fosfolípidos", "Esteroides", "Organizador visual"] },
  { t: "2.2 Ácidos grasos", ic: "🥑", c: "#5D7A0B", ini: "s-ini2", pts: ["Saturados e insaturados", "¿Sólida o líquida?", "Grasas, salud y etiquetas"], prod: ["🏷️", "Comparación de etiquetas de cinco productos", "una <b>comparación de etiquetas</b> de cinco productos y una <b>recomendación</b> para tu familia."],
    preg: "¿Por qué la mantequilla es sólida y el aceite es líquido, si ambos son grasas?", prop: "explicar cómo la <b>estructura</b> de los ácidos grasos se relaciona con su <b>función</b> y con tu <b>salud</b>.",
    rec: [["Los lípidos se disuelven bien en agua.", "f", "Casi no se disuelven: son apolares."], ["Un gramo de lípidos guarda más energía que un gramo de glúcidos.", "v", "Los lípidos dan 9 kcal por gramo; los glúcidos, 4."], ["El colesterol está solo en los alimentos de origen animal.", "v", "Y tu hígado también lo fabrica."], ["Un triglicérido tiene cuatro anillos de carbono.", "f", "Los cuatro anillos son de los esteroides. El triglicérido tiene un glicerol y tres ácidos grasos."], ["Una molécula hidrofóbica rechaza el agua.", "v", "La que se lleva bien con el agua es hidrofílica."]],
    lec: [["#5D7A0B", "Los ácidos grasos", ["¿En qué se diferencian los tres tipos? (tabla 3)", "¿Qué es el punto de fusión?", "¿Por qué algunas grasas son sólidas y otras, líquidas?"]],
      ["#C62828", "Grasas y salud", ["¿Qué hace cada tipo en la célula y en la salud? (tabla 4)", "¿Qué son las grasas trans?", "¿Cuánta grasa saturada se recomienda al día, como máximo?"]],
      ["#1565C0", "Las etiquetas", ["¿Cómo se calcula qué parte de la grasa es saturada?", "¿Qué avisa el octógono?", "¿Qué datos trae cada producto? (figura 4)"]]],
    ticket: ["Tipos de ácidos grasos", "Punto de fusión", "Sólida o líquida", "Grasas trans", "Grasas y salud", "Leer etiquetas"] },
  { t: "2.3 Triglicéridos y fosfolípidos", ic: "🧩", c: "#6A1B9A", ini: "s-ini3", pts: ["El enlace éster", "Se forma un triglicérido", "Fosfolípido y bicapa"], prod: ["🔬", "Modelos moleculares con plastilina o papel", "un <b>modelo</b> de triglicérido y otro de fosfolípido, con plastilina y palillos o con papel."],
    preg: "¿Para qué necesitan lípidos tus células?", prop: "explicar cómo se forman los <b>triglicéridos</b> y los <b>fosfolípidos</b>, y cómo se ordenan en la <b>membrana</b>.",
    rec: [["Un ácido graso saturado no tiene dobles enlaces.", "v", "Por eso su cadena es recta."], ["Los dobleces hacen que las cadenas se junten más.", "f", "Las separan: se atraen menos."], ["Tu cuerpo fabrica los omega-3 y los omega-6.", "f", "Son esenciales: los obtienes de los alimentos."], ["El exceso de grasas saturadas sube el colesterol LDL.", "v", "El LDL se acumula en las arterias."], ["Para comparar dos productos conviene usar los datos por 100 g.", "v", "Las porciones pueden ser distintas."]],
    lec: [["#6A1B9A", "Las piezas y el enlace éster", ["¿Qué parte de cada pieza se une? (tabla 5)", "¿De dónde sale el agua?", "¿Qué queda uniendo las dos piezas?"]],
      ["#C2410C", "El triglicérido", ["¿Cuántas veces ocurre la reacción? (figura 6)", "¿Qué hacen las lipasas cuando te falta energía?"]],
      ["#1565C0", "El fosfolípido", ["¿Qué significa que sea anfipático? (figura 7)", "¿Qué efecto tienen las colas insaturadas en la membrana?"]]],
    ticket: ["Piezas de los lípidos", "Enlace éster", "Triglicérido", "Fosfolípido", "Bicapa de la membrana", "Membrana fluida"] }];

/* Actividades formativas y listas de cotejo: texto exacto de la separata 2. */
const ACT = {
  1: { t: "explica las propiedades y tipos de los lípidos que se encuentran en la dieta cotidiana a partir de un organizador visual de manera personal.",
    c: ["Escribe «Lípidos» en el centro y abre dos ramas: propiedades y tipos.", "En propiedades, coloca cuatro. Indica a qué se debe cada una y para qué sirve.", "En tipos, coloca triglicéridos, fosfolípidos y esteroides. Indica su estructura y su función.", "Agrega a cada tipo dos alimentos que consumas en casa.", "Une las ideas con flechas y palabras de enlace.", "Explica en tres a cinco líneas por qué tu cuerpo necesita los tres tipos."],
    l: ["Presenta cuatro propiedades con su causa y su utilidad.", "Clasifica los lípidos en triglicéridos, fosfolípidos y esteroides.", "Relaciona la estructura de cada tipo con su función.", "Incluye dos alimentos de su dieta por cada tipo.", "Conecta las ideas con flechas y palabras de enlace.", "Explica por qué el cuerpo necesita los tres tipos."] },
  2: { t: "explica la relación entre la estructura química y función biológica de los ácidos grasos comparando etiquetas de productos grasos cotidianos de manera personal.",
    c: ["Elabora una tabla con los cinco productos de la figura 4. Usa los datos por 100 g.", "Calcula qué porcentaje de la grasa de cada producto es saturada. Indica qué tipo de ácido graso predomina.", "Explica, con los dobles enlaces, por qué la mantequilla es sólida y el aceite de oliva es líquido.", "Explica una función biológica de cada tipo de ácido graso.", "Compara la grasa saturada de una porción de mantequilla y de una de aceite de oliva con los 22 g al día.", "Recomienda qué grasa usar para cocinar, para untar y para la lonchera. Justifica con dos datos."],
    l: ["Organiza los datos de los cinco productos en una tabla.", "Calcula correctamente los porcentajes de grasa saturada.", "Relaciona los dobles enlaces con el estado sólido o líquido.", "Explica una función biológica de cada tipo de ácido graso.", "Compara las porciones con la cantidad recomendada al día.", "Justifica su recomendación con datos de las etiquetas."] },
  3: { t: "explica la formación de triglicéridos y fosfolípidos a partir de la construcción de modelos moleculares de manera personal.",
    c: ["Prepara las piezas de la tabla 5 con plastilina y palillos, o con recortes de papel.", "Arma un triglicérido. Coloca una bolita de agua por cada enlace que formes.", "Arma un fosfolípido con un ácido graso saturado y uno insaturado.", "Dibuja ambos modelos y rotula: glicerol, ácidos grasos, fosfato, enlaces éster y agua.", "Compara los dos modelos en una tabla: piezas, agua que sale, relación con el agua y función.", "Dibuja una bicapa con ocho fosfolípidos y explica por qué se ordenan así."],
    l: ["Construye el triglicérido con un glicerol y tres ácidos grasos.", "Construye el fosfolípido con un glicerol, dos ácidos grasos y un fosfato.", "Representa una molécula de agua por cada enlace formado.", "Rotula las piezas y los enlaces éster en sus dibujos.", "Compara ambas moléculas con los cuatro criterios.", "Explica la bicapa con la cabeza hidrofílica y las colas hidrofóbicas."] } };
