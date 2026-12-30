/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-52",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "TEMA 5.2<br>AGRICULTURA<br>Y ALIMENTOS",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "11th – 2027",
  total_estudiantes: 25,      // para la ruleta, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  video: "YdXb7V490Rg",       // video de la motivación (canal del docente; necesita internet)
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  titulo_menu: "Tema 5.2 · Agricultura y alimentos",
  separata: "Separata 5.2"
};

/* Las cuatro clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "Tierra, personas y alimentos", ic: "🌍", c: "#9A5B00", ini: "s-ini", pts: ["La tierra es finita", "Grupos marginados", "Distribución y desperdicio"], prod: ["🗺️", "Organizador visual", ""],
    lec: [["#9A5B00", "Tierra y dieta", ["¿En qué región bajó más la tierra agrícola por persona? (figura 1)", "¿Desde cuándo se cultiva la mayor parte de la mejor tierra?", "¿Por qué no ha habido grandes escaseces de alimentos?"]],
      ["#C62828", "Personas marginadas", ["¿Qué tareas agrícolas suelen hacer las mujeres y cuáles los hombres?", "¿Qué desigualdades siguen presentes en Sudáfrica?", "¿Qué limita el acceso de las mujeres al mercado?"]],
      ["#1565C0", "Distribución", ["¿Dónde vivía la mayoría de las personas desnutridas en 2021?", "¿Cuántas personas consumen más alimentos de los que necesitan?", "¿Qué argumentos hay en contra de mover el exceso de alimentos?"]]],
    ticket: ["Uso de la tierra", "Transición nutricional", "Grupos marginados", "Brecha de género", "Desperdicio", "Distribución desigual"] },
  { t: "Sistemas agrícolas del mundo", ic: "🚜", c: "#2B7A33", ini: "s-ini2", pts: ["Suelos y potencial agrícola", "Tipos de agricultura", "Técnicas tradicionales"], prod: ["📝", "Lista contra el desperdicio", "una <b>lista de 10 formas</b> en las que puedes reducir el desperdicio de alimentos."],
    preg: "¿Por qué en un mismo valle hay granjas tan distintas?", prop: "explicar por qué los <b>sistemas agrícolas</b> son tan diferentes y qué <b>factores</b> influyen en las elecciones de los agricultores.",
    rec: [["La mayor parte de la tierra agrícola se usa para la ganadería.", "v", "Cerca de dos tercios son para ganadería y un tercio para cultivos."], ["Hoy hay más tierra agrícola por persona que en 1961.", "f", "Ha disminuido en todas las regiones, porque la población creció."], ["Cuando suben los ingresos, la dieta suele cambiar.", "v", "Es la transición nutricional: se come más carne, lácteos y productos vegetales."], ["El mundo no produce suficientes alimentos para todos.", "f", "Produce suficientes, pero no se distribuyen por igual y se desperdician."], ["Las mujeres suelen tener acceso limitado a la tierra y al crédito.", "v", "Por eso muchas quedan en parcelas pequeñas, de subsistencia."]],
    lec: [["#2B7A33", "Suelos", ["¿Qué cambió con los arados de acero?", "¿Qué son los chernozems?", "¿Qué pasó con algunos suelos de fertilidad media-alta?"]],
      ["#1565C0", "Tipos de agricultura", ["¿En qué se diferencian una granja familiar y una corporativa?", "¿Qué problemas puede traer el monocultivo?", "¿Por qué la agricultura orgánica necesita más tierra?"]],
      ["#B26A00", "Técnicas tradicionales", ["¿Qué es la trashumancia en los Alpes?", "¿Por qué los camellos son tan importantes para el pastoralismo?", "¿Qué está reemplazando al nomadismo de los Pokot?"]]],
    ticket: ["Potencial de los suelos", "Clasificación", "Opuestos", "Jamaica y Canadá", "Pastoralismo nómada", "Tala y quema"] },
  { t: "Revolución Verde y suelo", ic: "🌾", c: "#B23A1E", ini: "s-ini3", pts: ["La Revolución Verde", "Fertilizantes y alternativas", "Conservar el suelo"], prod: ["🕸️", "Dos diagramas de araña", "dos <b>diagramas de araña</b>: uno con las ventajas de la Revolución Verde y otro con sus desventajas potenciales."],
    preg: "¿Qué ocurre cuando la agricultura busca producir cada vez más?", prop: "evaluar la <b>Revolución Verde</b> y explicar cómo se puede recuperar la <b>fertilidad</b> y <b>conservar</b> el suelo.",
    rec: [["Los suelos de la selva tropical son los más fértiles del mundo.", "f", "Son lixiviados, ácidos y pobres en nutrientes."], ["La agricultura de subsistencia produce alimentos para el propio hogar.", "v", "La comercial vende sus productos para obtener ganancias."], ["La agricultura en secano depende de la lluvia.", "v", "La de regadío recibe agua extra."], ["Los nómadas completos cultivan la tierra todo el año.", "f", "No practican el cultivo: pastorean su ganado y comercian."], ["En la tala y quema, la parcela se usa sin descanso.", "f", "Después de 2 o 3 años se abandona, porque baja la fertilidad."]],
    lec: [["#B23A1E", "Revolución Verde", ["¿Qué necesitaba el arroz IR8 para rendir más?", "¿Entre quiénes aumentó la desigualdad?", "¿De quiénes dependen los países de bajos ingresos para los insumos?"]],
      ["#5D4037", "Fertilidad", ["¿De qué depende la duración del barbecho?", "¿Qué lograron en Etiopía con compost y labranza de conservación?", "¿Cómo ayudan los árboles gao a los cultivos?"]],
      ["#1565C0", "Conservación", ["¿Cómo frenan el agua las líneas de piedras?", "¿Por qué los abonos verdes ayudan a retener agua?", "¿Qué se recomienda en las pendientes más empinadas?"]]],
    ticket: ["Revolución Verde", "Consecuencias", "Fertilizantes", "Alternativas", "Métodos en laderas", "Tres frentes"] },
  { t: "Dietas y futuro de los alimentos", ic: "🥗", c: "#6A2C8A", ini: "s-ini4", pts: ["Dieta y niveles tróficos", "Estrategias globales", "Seguridad alimentaria"], prod: ["🛒", "Escrito sobre sustitutos de carne", "un <b>escrito</b> sobre los sustitutos de carne de origen vegetal de tu supermercado y su diferencia de precio con la carne."],
    preg: "¿Se puede alimentar a todas las personas sin agotar la tierra?", prop: "explicar por qué algunas <b>dietas</b> son más sostenibles y evaluar <b>estrategias</b> para lograr la <b>seguridad alimentaria</b>.",
    rec: [["Las variedades de alto rendimiento son la base de la Revolución Verde.", "v", "Se conocen como VAR."], ["Todos los agricultores pudieron pagar las VAR.", "f", "Algunos no pudieron costearlas y otros se endeudaron."], ["El barbecho deja un campo sin cultivos por un tiempo.", "v", "Así el suelo recupera parte de su fertilidad."], ["Las micorrizas son una plaga de las raíces.", "f", "Son hongos asociados a las raíces que ayudan a absorber minerales."], ["Los árboles cortavientos ayudan contra la erosión eólica.", "v", "Reducen la velocidad del viento."]],
    lec: [["#6A2C8A", "Dietas", ["¿Qué factores, además del ingreso, causan la transición nutricional?", "¿Por qué los sistemas basados en cultivos son más eficientes en energía?", "¿Qué dificultad tiene una dieta vegetariana?"]],
      ["#2B7A33", "Estrategias", ["¿Qué es la volatilización del nitrógeno?", "¿Por qué el arroz inundado produce metano?", "¿Qué ventaja tiene el gen SUSIBA2?"]],
      ["#1565C0", "Seguridad alimentaria", ["¿Cuándo hay seguridad alimentaria?", "¿Qué países incluye el índice global?", "¿Qué puede hacer que baje la demanda de un alimento?"]]],
    ticket: ["Niveles tróficos", "Transición nutricional", "Ventajas de cada dieta", "Estrategias globales", "Metano del ganado", "Seguridad alimentaria"] }];

/* Actividades y listas de cotejo: texto del Canva y de la separata 5.2. */
const PASOS = ["Percibir y comprender la información de forma clara.", "Identificar las ideas principales.", "Organizar y secuenciar la información.", "Seleccionar un medio de comunicación.", "Explicar."];
const ACT = {
  1: { num: 1, ind: true, rel: 32.5, ct: "Consigna", t: "evalúa sobre el traslado de alimentos desde zonas con excedentes a zonas con déficit a partir de un organizador visual de manera personal mostrando compromiso.",
    c: ["Identifica dos zonas con excedentes y dos con déficit, especificando alimentos y criterios de estacionalidad y calidad.", "Elige un organizador visual y delimita las secciones: origen, tránsito, destino, beneficios/costos, obstáculos y soluciones.", "Detalla el flujo: origen → intermediarios → transporte → almacenamiento → distribución, e indica actores y medios disponibles."],
    l: ["El organizador visual muestra claramente el flujo de alimentos desde zonas excedentarias a deficitarias.", "Incluye conceptos clave como producción, transporte y distribución.", "La información se organiza de manera lógica y visualmente clara.", "Demuestra compromiso en la elaboración y explicación."] },
  2: { num: 2, ind: true, rel: 33.5, ct: "Procesos mentales", t: "explica sobre las formas en las que puedes reducir el desperdicio de alimentos a través de una lista (10 opciones) escrita de manera personal mostrando compromiso.", c: PASOS,
    l: ["La lista incluye al menos cinco formas prácticas para reducir el desperdicio.", "Cada sugerencia es clara, realista y está bien fundamentada.", "La información se presenta de forma organizada y comprensible.", "Muestra compromiso personal en la propuesta."] },
  3: { num: 3, ind: true, rel: 32.5, ct: "Procesos mentales", t: "evalúa sobre la influencia de la Revolución Verde a partir de dos diagramas de araña: uno que muestre las ventajas y el otro que muestre sus desventajas potenciales de manera personal mostrando interés.", c: PASOS,
    l: ["El primer diagrama muestra al menos tres ventajas claras de la Revolución Verde.", "El segundo diagrama muestra al menos tres desventajas o impactos negativos.", "Los diagramas son visualmente claros y la información está bien organizada.", "La explicación demuestra comprensión del tema e interés."] },
  4: { num: 4, ind: true, rel: 30, ct: "Procesos mentales", t: "averigua qué sustitutos de carne de origen vegetal (si los hay) están disponibles en tu supermercado más cercano y las diferencias en precio de la carne convencional a través de un escrito de manera personal mostrando compromiso.", c: PASOS,
    l: ["Identifica al menos tres sustitutos de carne vegetal disponibles localmente.", "Compara precios entre los sustitutos y la carne convencional.", "La información se presenta de manera clara y organizada.", "Demuestra compromiso en la investigación y análisis."] } };
