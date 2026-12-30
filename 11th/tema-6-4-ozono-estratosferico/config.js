/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-64",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "TEMA 6.4<br>OZONO<br>ESTRATOSFÉRICO",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "11th – 2027",
  video: "LCcOQT1URZM",       // video del Canva (canal nmásmedia; necesita internet)
  total_estudiantes: 25,      // para la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  titulo_menu: "Tema 6.4 · Ozono estratosférico",
  separata: "Separata 6.4"
};

/* Las dos clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "La radiación UV y el ozono", ic: "☀️", c: "#7A1FA2", ini: "s-ini", pts: ["Radiación solar y UV", "Formación del ozono", "Impactos de la radiación UV"], prod: ["📄", "Texto sobre ozono y salud", ""],
    lec: [["#7A1FA2", "Radiación solar", ["¿Para qué usamos las ondas de radio?", "¿Por qué la luz visible es vital para la vida?", "¿Qué produce la radiación gamma?"]],
      ["#B84300", "Radiación UV", ["¿Todos los individuos de una especie reaccionan igual a la UVB?", "¿Qué otros factores modifican el estrés que causa la UVB?", "¿Dónde viven los microorganismos que resisten la UVC?"]],
      ["#00756B", "Ozono y vida", ["¿Qué gas también destruye el ozono de forma natural?", "¿Por qué varía el espesor de la capa de ozono?", "¿Qué podría pasar con los cultivos si la UVB sube 30 %?"]]],
    ticket: ["Espectro", "UVA, UVB y UVC", "Escudo de ozono", "Formación del O₃", "UV y salud", "UV y ecosistemas"] },
  { t: "El agujero y el acuerdo", ic: "🌍", c: "#00756B", ini: "s-ini2", pts: ["Equilibrio y SAO", "El agujero de ozono", "Protocolo de Montreal"], prod: ["⚖️", "Evaluación del Protocolo", "una <b>evaluación</b> del Protocolo de Montreal, con argumentos, contraargumentos y una conclusión."],
    preg: "¿Cómo puede un aerosol usado en una casa romper el ozono que está a más de 16 km de altura?", prop: "explicar cómo las <b>sustancias agotadoras</b> rompen el equilibrio del ozono y evaluar qué logró el <b>Protocolo de Montreal</b>.",
    rec: [["Una onda más corta tiene más energía.", "v", "Por eso la radiación UV es más peligrosa que la luz visible."], ["La capa de ozono deja pasar toda la UVC.", "f", "La UVC se absorbe por completo antes de llegar al suelo."], ["El ozono tiene tres átomos de oxígeno.", "v", "Se forma cuando un átomo de oxígeno se une a una molécula de O₂."], ["La mayor parte del ozono se forma sobre los polos.", "f", "Se forma sobre el ecuador y los trópicos. Los vientos lo llevan a los polos."], ["La radiación UV también afecta al fitoplancton.", "v", "Reduce su fotosíntesis y su productividad."]],
    lec: [["#B84300", "Las SAO", ["¿Por qué los CFC se usaban en tantos productos?", "¿Qué fuentes naturales liberan cloro?", "¿Qué enlace del CFC se rompe en la estratosfera?"]],
      ["#00756B", "El Protocolo", ["¿Por qué hay demanda de CFC en países de bajos ingresos?", "¿Para qué sirve el mecanismo financiero?", "¿Qué hacen los gobiernos para cumplir el acuerdo?"]],
      ["#7A1FA2", "Límites planetarios", ["¿Qué buscaba proteger la Convención de Viena?", "¿En qué año eliminó Europa las SAO?", "¿Para qué se usa el bromuro de metilo?"]]],
    ticket: ["Equilibrio", "SAO y CFC", "Ciclo del cloro", "Agujero de ozono", "Protocolo de Montreal", "Límite planetario"] }];

/* Actividades y listas de cotejo: texto del Canva y de la separata 6.4. En la lista 2 no se proyectan los ejemplos de argumentos: serían la respuesta. */
const ACT = {
  1: { num: 1, ind: true, rel: 32.5, ct: "Procesos mentales", t: "explique la formación del ozono en la estratosfera y analice, con ejemplos pertinentes, en qué medida el agotamiento de esta capa impacta negativamente en la salud humana debido al aumento de la radiación ultravioleta.",
    c: ["Comprender los conceptos y la terminología.", "Identificar los principales efectos (ejemplos).", "Organizar y secuenciar los argumentos y contraargumentos.", "Concluir.", "Explicar de manera escrita."],
    l: ["Explica el proceso de formación del ozono estratosférico.", "Define correctamente los conceptos clave.", "Identifica al menos dos efectos negativos del agotamiento del ozono en la salud humana.", "Organiza la información presentando argumentos y al menos un contraargumento.", "Concluye de manera coherente evaluando en qué medida el agotamiento del ozono impacta negativamente en la salud humana."] },
  2: { num: 2, ind: true, rel: 32, ct: "Procesos mentales", t: "evalúa sobre la efectividad del Protocolo de Montreal para la protección de la capa de ozono.",
    c: ["Comprender el término de instrucción.", "Definir 4 argumentos.", "Elaborar 4 contraargumentos.", "Concluir."],
    l: ["Presenta cuatro argumentos que sustentan la efectividad del Protocolo de Montreal.", "Presenta cuatro contraargumentos que cuestionan o limitan la efectividad del Protocolo de Montreal.", "Concluye de manera equilibrada evaluando el grado de efectividad del Protocolo de Montreal, reconociendo tanto sus logros como sus limitaciones."] } };
