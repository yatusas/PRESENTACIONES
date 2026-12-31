/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-12",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "1.2<br>SISTEMAS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "10th – 2027",
  total_estudiantes: 25,      // para la ruleta y los grupos, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  video: "nMwKRdC5DcI",       // canal Curiosfera, 5 min 50 s. El del Canva (B5cJq26WzI4) no se puede ver dentro de la página, solo en YouTube
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  titulo_menu: "1.2 · Sistemas",
  separata: "Separata 1.2"
};

/* Las cuatro clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "Partes y flujos", ic: "🧩", c: "#00629B", ini: "s-ini", pts: ["Qué es un sistema", "Diagramas y flujos", "Abiertos y cerrados"], prod: ["📐", "Diagrama de un ecosistema", ""],
    lec: [["#00629B", "Enfoque de sistemas", ["¿Qué ignora el enfoque reduccionista cuando estudia un sistema complejo?", "¿En qué otras materias se puede usar el enfoque de sistemas?", "¿Qué dos cosas forman un sistema?"]],
      ["#C2410C", "Diagramas", ["¿Qué muestra la figura 1 sobre una sociedad?", "¿Qué permite la difusión en el árbol?", "¿Qué procesos escribirías en cada flecha de la figura 2?"]],
      ["#6B3FA0", "Abiertos y cerrados", ["¿Por qué no se cuentan los meteoritos ni las naves espaciales?", "¿Qué ciclos se aproximan a sistemas cerrados?", "¿Existen sistemas cerrados naturales en la Tierra?"]]],
    ticket: ["Qué es un sistema", "Dos enfoques", "Diagrama del árbol", "Transferencias", "Transformaciones", "Abiertos y cerrados"] },
  { t: "Bucles y equilibrio", ic: "🔁", c: "#C2410C", ini: "s-ini2", pts: ["Gaia y las escalas", "Bucles negativo y positivo", "Equilibrio"], prod: ["🗣️", "Diagramas de retroalimentación", "un <b>diagrama de sistema</b> de cada tipo de retroalimentación, y los explicarás oralmente."],
    preg: "¿Por qué tu cuerpo vuelve solo a su temperatura normal, pero el hielo de los polos no se recupera solo?", prop: "explicar cómo la <b>retroalimentación negativa</b> estabiliza un sistema y cómo la <b>positiva</b> lo aleja de su equilibrio.",
    rec: [["Una lista de partes sin relaciones ya es un sistema.", "f", "Hacen falta las relaciones: juntas forman un todo."], ["En un diagrama, las cajas son almacenamientos y las flechas, flujos.", "v", "La punta de la flecha indica la dirección del flujo."], ["La caída de hojas al suelo es una transformación.", "f", "Es una transferencia: solo cambia la ubicación."], ["Un sistema cerrado intercambia energía, pero no materia.", "v", "La Tierra se considera un sistema cerrado."], ["Las personas somos sistemas cerrados.", "f", "Somos abiertos: comemos, bebemos y producimos desechos."]],
    lec: [["#C2410C", "La Tierra y las escalas", ["¿De dónde viene el nombre «Gaia»?", "¿Qué es un bioma? Menciona tres ejemplos.", "¿Qué significa que la Tierra tenga una homeostasis?"]],
      ["#00629B", "Retroalimentación negativa", ["¿Cómo podría responder la vegetación a más CO₂ en el aire?", "¿Qué determina la temperatura de DaisyWorld?", "¿Por qué la retroalimentación negativa es una fuerza estabilizadora?"]],
      ["#6B3FA0", "Equilibrio y bucles positivos", ["¿Qué ocurre con el equilibrio durante la sucesión?", "¿Por qué el crecimiento exponencial es retroalimentación positiva?", "¿Qué podría pasarle al clima tras el calentamiento global?"]]],
    ticket: ["Hipótesis Gaia", "Escalas", "Bucle negativo", "DaisyWorld", "Tipos de equilibrio", "Bucle positivo"] },
  { t: "Límites y modelos", ic: "🎚️", c: "#6B3FA0", ini: "s-ini3", pts: ["Puntos de inflexión", "Modelos", "Propiedades emergentes"], prod: ["🖼️", "Póster digital", "un <b>póster digital</b>, en grupo, para sensibilizar sobre la importancia de los puntos de inflexión."],
    preg: "¿Cómo puede un cambio pequeño causar un cambio enorme en todo un ecosistema?", prop: "explicar los <b>puntos de inflexión</b>, valorar los <b>modelos</b> que los predicen y reconocer las <b>propiedades emergentes</b> de un sistema.",
    rec: [["La retroalimentación negativa es dañina para el sistema.", "f", "«Negativa» significa que frena el cambio y ayuda a la estabilidad."], ["Sudar cuando tienes calor es un ejemplo de retroalimentación negativa.", "v", "El sudor se evapora, enfría el cuerpo y la temperatura vuelve a su nivel."], ["En la retroalimentación positiva, el cambio se refuerza.", "v", "Por ejemplo: menos hielo, menos reflejo, más calor y menos hielo."], ["En un equilibrio estable, el sistema forma un equilibrio nuevo.", "f", "Eso es inestable. En el estable, vuelve al equilibrio original."], ["En DaisyWorld, las margaritas blancas enfrían el planeta.", "v", "Reflejan más energía de la estrella."]],
    lec: [["#6B3FA0", "Puntos de inflexión", ["¿Qué otros sistemas están en riesgo, además de los cuatro de la clase?", "¿Qué efectos tiene El Niño fuera de Sudamérica?", "¿Por qué los retrasos dificultan predecir un punto de inflexión?"]],
      ["#00629B", "Modelos", ["¿Cómo puede influir en un modelo la persona que lo elabora?", "¿Qué pasa cuando un modelo predice muy lejos en el futuro?", "¿Qué muestra y qué no muestra la figura 14?"]],
      ["#C2410C", "Propiedades emergentes", ["¿Por qué la depredación puede beneficiar a la presa?", "¿Qué es un nivel trófico?", "¿Por qué abundan los zorros cuando falta el lobo?"]]],
    ticket: ["Punto de inflexión", "Sistemas en riesgo", "Qué es un modelo", "Fortalezas y límites", "Depredador y presa", "Cascada trófica"] },
  { t: "Resiliencia", ic: "💪", c: "#2F6F1F", ini: "s-ini4", pts: ["Resistir y recuperarse", "Diversidad y reservas", "La acción humana"], prod: ["📽️", "Presentación en grupo", "una <b>presentación digital</b>, en grupo, sobre la resiliencia de un ecosistema."],
    preg: "Después del mismo incendio, ¿por qué un ecosistema se recupera pronto y otro no?", prop: "explicar qué es la <b>resiliencia</b>, qué la fortalece y cómo las <b>personas</b> pueden reducirla.",
    rec: [["Un punto de inflexión es un umbral crítico.", "v", "Al cruzarlo, un cambio pequeño puede causar una respuesta enorme."], ["Todos los ecosistemas responden poco a poco, siempre.", "f", "Algunos cambian de golpe cuando alcanzan el umbral."], ["Un modelo es una copia exacta de la realidad.", "f", "Es una versión simplificada: pierde algo de precisión."], ["Una propiedad emergente aparece cuando los componentes interactúan.", "v", "Por ejemplo, las oscilaciones entre lemmings y búhos."], ["Sin el lobo, las plantas aumentan.", "f", "Aumentan los ciervos, y ellos consumen más plantas."]],
    lec: [["#2F6F1F", "Resiliencia", ["¿Un sistema social también puede ser resiliente?", "¿Qué relación tiene la resiliencia con el equilibrio de estado estacionario?", "¿Sobre qué influye el tamaño de los almacenamientos?"]],
      ["#8A5A00", "Pradera y trigo", ["¿Cuánto miden las gramíneas de la pradera de pastos altos?", "¿Qué protege a estas plantas del fuego?", "¿Por qué el suelo del trigo necesita nutrientes añadidos?"]],
      ["#C2410C", "La acción humana", ["¿Dónde quedan atrapados los nutrientes en el bosque tropical?", "¿Qué especies son las más amenazadas por la tala?", "¿Qué ocurre con las cadenas alimentarias?"]]],
    ticket: ["Resistencia", "Recuperación", "Diversidad", "Almacenamientos", "Pradera y trigo", "Deforestación"] }];

/* Actividades y listas de cotejo: texto del Canva y de la separata 1.2. Orden de las clases del Canva. */
const ACT = {
  1: { num: 1, ind: true, rel: 30.5, ct: "Procesos mentales", t: "elabora (produce) un diagrama de sistema a partir de una descripción de un ecosistema real de interés de manera personal mostrando compromiso.",
    c: ["Identificar los componentes del ecosistema.", "Decidir la estructura del diagrama de sistema.", "Seleccionar los componentes por sus interacciones o relaciones.", "Aplicar el diseño.", "Elaborar el diagrama de sistema."],
    l: ["Identifica al menos cuatro componentes del ecosistema real seleccionado (ej.: productores, consumidores, descomponedores, componentes abióticos).", "Selecciona componentes que tienen interacciones o relaciones entre sí dentro del ecosistema.", "Decide una estructura clara para el diagrama de sistema (entradas, salidas, almacenamientos, flujos).", "Aplica el diseño incluyendo símbolos, flechas y etiquetas que representan los flujos de materia o energía.", "El diagrama de sistema está completo y representa el ecosistema real de manera comprensible."] },
  2: { num: 2, ind: true, rel: 33.5, min: 2, minT: "cada explicación", ct: "Procesos mentales", t: "explica sobre los sistemas a partir de la creación de diagramas de sistemas que representen ejemplos de retroalimentación positiva y negativa de manera personal mostrando entusiasmo.",
    c: ["Percibir y comprender los tipos de retroalimentación.", "Identificar y seleccionar un ejemplo de retroalimentación asignado.", "Organizar y secuenciar la información en un diagrama de sistema.", "Seleccionar un medio de comunicación (presentación).", "Explicar de manera oral."],
    l: ["Identifica la retroalimentación positiva (amplifica cambios) y negativa (estabiliza el sistema).", "Selecciona un ejemplo concreto de retroalimentación positiva o negativa.", "Construye un diagrama de sistema para el ejemplo de retroalimentación positiva o negativa con depósitos y flujos.", "El diagrama incluye flechas que indican la dirección del efecto.", "Explica oralmente ambos diagramas y sus ejemplos de retroalimentación."] },
  3: { num: 3, ind: false, rel: 33.5, min: 2, minT: "cada exposición", ct: "Procesos mentales", t: "explica sobre el punto de inflexión a partir de la creación de un póster digital para sensibilizar a los compañeros/as sobre la importancia de los puntos de inflexión de manera grupal mostrando responsabilidad.",
    c: ["Percibir y comprender los conceptos de punto de inflexión.", "Identificar las causas y la tolerancia del ecosistema.", "Organizar y secuenciar la información a partir de una presentación.", "Seleccionar un programa visual digital.", "Explicar de manera oral el caso seleccionado."],
    l: ["Comprende el concepto de punto de inflexión.", "Selecciona un ejemplo concreto de ecosistema que haya alcanzado el punto de inflexión.", "Identifica las causas que llevaron al ecosistema al punto de inflexión.", "La presentación digital incluye imágenes, diagramas o gráficos que apoyan la explicación.", "Expone oralmente el caso seleccionado describiendo el punto de inflexión del ecosistema."] },
  4: { num: 4, ind: false, rel: 36, min: 3, minT: "cada exposición", ct: "Procesos mentales", t: "explica sobre la resiliencia a través de una presentación de ejemplos de ecosistemas de manera grupal mostrando interés.",
    c: ["Percibir y comprender los conceptos de resiliencia.", "Identificar las causas y la tolerancia del ecosistema.", "Organizar y secuenciar la información a partir de una presentación.", "Seleccionar un programa visual digital.", "Explicar de manera oral el caso seleccionado."],
    l: ["Comprende el concepto de resiliencia.", "Selecciona un ejemplo concreto de ecosistema que haya alcanzado la resiliencia.", "Identifica las causas que llevaron al ecosistema a mantener la resiliencia.", "La presentación digital incluye imágenes, diagramas o gráficos que apoyan la explicación.", "Expone oralmente el caso seleccionado describiendo la resiliencia del ecosistema."] } };
