/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "11th-62",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "TEMA 6.2<br>CAMBIO CLIMÁTICO:<br>CAUSAS Y EFECTOS",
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
  titulo_menu: "Tema 6.2 · Cambio climático: causas y efectos",
  separata: "Separata 6.2"
};

/* Las tres clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "Clima y pruebas del cambio", ic: "❄️", c: "#00687A", ini: "s-ini", pts: ["Tiempo y clima", "Emisiones de CO₂", "Hielo, árboles y sedimentos"], prod: ["📄", "Informe sobre el CO₂", ""],
    lec: [["#00687A", "El clima", ["¿Qué variables incluye el clima, además de la temperatura?", "¿Cómo cambió el clima a lo largo del siglo XX?", "¿Qué es la suposición de consistencia climática?"]],
      ["#BF2A45", "Emisiones de CO₂", ["¿De dónde viene la mayor parte del CO₂ adicional?", "¿Qué absorbe cerca de la mitad del CO₂ producido?", "¿Cuántas ppm de CO₂ había durante las eras glaciares?"]],
      ["#8A5A00", "Los registros", ["¿Qué ocurrió hace unos 55 millones de años?", "¿Qué evidencias de los anillos son contradictorias?", "¿Qué indican las dunas de arena fósiles?"]]],
    ticket: ["Tiempo y clima", "30 años de datos", "CO₂ desde 1750", "Tres archivos", "800 000 años", "CO₂ amplificador"] },
  { t: "Gases e impactos", ic: "🌡️", c: "#BF2A45", ini: "s-ini2", pts: ["Efecto invernadero intensificado", "Impactos en los ecosistemas", "Impactos en las sociedades"], prod: ["📊", "Informe con un climograma", "un <b>informe</b> sobre un ecosistema concreto, con su climograma y sus datos de CO₂."],
    preg: "Si el CO₂ sube en todo el planeta, ¿qué cambia en un arrecife, en un campo de cultivo o en Huaraz?", prop: "explicar cómo los <b>gases de efecto invernadero</b> cambian el clima y qué <b>impactos</b> tienen en los ecosistemas y en las sociedades.",
    rec: [["El clima describe lo que pasa en el cielo esta tarde.", "f", "Eso es el tiempo atmosférico. El clima se estudia en 30 años o más."], ["Antes de la era industrial había unas 280 ppm de CO₂ en el aire.", "v", "En la década de 2020 llegó a unas 420 ppm: 50 % más."], ["Las burbujas del hielo guardan aire antiguo.", "v", "Con ellas se conoce el CO₂ de los últimos 800 000 años."], ["Un anillo ancho indica un año malo para el árbol.", "f", "Un anillo ancho indica buen crecimiento: un año más cálido y húmedo."], ["El CO₂ aumenta hoy al mismo ritmo que en el pasado.", "f", "Subir 35 ppm tomaba 1000 años. Ahora tomó 17."]],
    lec: [["#BF2A45", "Gases", ["¿Cuánto metano emite el ganado cada año?", "¿Por qué EE. UU. emite relativamente poco metano?", "¿Cuántas toneladas de carbono se emiten por año desde 2020?"]],
      ["#00687A", "Ecosistemas", ["¿Por qué las praderas se recuperan rápido de un incendio?", "¿Qué podría pasarle al clima del noroeste de Europa?", "¿Por qué el nitrógeno limita el beneficio del CO₂ en las plantas?"]],
      ["#8A5A00", "Sociedades", ["¿Por qué los países de bajos ingresos son más vulnerables?", "¿Qué cambios se esperan en el trigo del Reino Unido?", "¿Qué pasó en el metro de Nueva York en 2012?"]]],
    ticket: ["Gases emitidos", "Metano", "Biomas", "Corales", "Nivel del mar", "Impactos en la sociedad"] },
  { t: "Bucles, límites y miradas", ic: "🔁", c: "#513A9A", ini: "s-ini3", pts: ["Retroalimentación", "Límite planetario", "Perspectivas"], prod: ["🖼️", "Póster digital", "un <b>póster digital</b>, en grupo, para concientizar sobre el cambio climático."],
    preg: "¿Por qué el hielo que se derrite hace que se derrita aún más hielo?", prop: "explicar los <b>bucles de retroalimentación</b> y los <b>puntos de inflexión</b>, y comparar <b>perspectivas</b> sobre el cambio climático.",
    rec: [["El CO₂ es el gas de efecto invernadero que más emitimos.", "v", "Es el 84 % de los gases que añadimos las personas."], ["Todo el metano viene de actividades humanas.", "f", "Cerca del 40 % viene de fuentes naturales, como los humedales."], ["El mar sube solo porque se derrite el hielo.", "f", "También sube porque el agua ocupa más espacio al calentarse."], ["Un coral se blanquea cuando pierde sus algas.", "v", "Si las algas no vuelven por mucho tiempo, el coral muere."], ["El cambio climático también afecta el trabajo y la salud.", "v", "Por ejemplo, con el estrés por calor o la expansión de la malaria."]],
    lec: [["#513A9A", "Límite planetario", ["¿Por qué es peligroso un objetivo de 1,5 a 2,0 °C?", "¿Qué anunció el Secretario General de la ONU en 2023?", "¿Un mismo factor puede causar los dos tipos de retroalimentación?"]],
      ["#BF2A45", "Personas y movimientos", ["¿Qué opina Lomborg del Protocolo de Kioto?", "¿Qué dice Thunberg sobre el Acuerdo de París?", "¿Qué críticas ha recibido Extinction Rebellion?"]],
      ["#00687A", "El IPCC", ["¿Qué evalúa cada uno de sus tres grupos?", "¿Cuántos expertos participaron en el informe de 2021?", "¿Para qué les sirve a los gobiernos?"]]],
    ticket: ["Positiva y negativa", "Bucle del albedo", "Bucle del metano", "Límite planetario", "Puntos de inflexión", "Perspectivas"] }];

/* Actividades y listas de cotejo: texto del Canva y de la separata 6.2. */
const PASOS = ["Percibir y comprender la información sobre los datos de CO₂.", "Identificar las tendencias y relaciones de los datos.", "Organizar y secuenciar cada sección del informe.", "Seleccionar las ideas principales para cumplir el objetivo.", "Explicar a través de un informe escrito."];
const ACT = {
  1: { num: 1, ind: true, rel: 31, ct: "Procesos mentales", t: "explica sobre las causas y efectos del cambio climático a partir del análisis de gráficos con datos de CO₂ de los pasados 800 000 años en relación a los ciclos glaciales a través de un informe de manera personal mostrando interés.", c: PASOS,
    l: ["El informe comprende el análisis de datos de CO₂ de los últimos 800 000 años.", "Identifica la tendencia general de CO₂ en relación con los ciclos glaciales (aumento durante períodos interglaciares).", "Relaciona el aumento de CO₂ con el incremento de temperatura y el retroceso de glaciares.", "Menciona al menos dos causas antropogénicas del aumento de CO₂.", "Menciona al menos dos efectos del cambio climático.", "El informe presenta las siguientes secciones ordenadas: introducción, análisis de datos, causas, efectos, conclusión."] },
  2: { num: 2, ind: true, rel: 33.5, ct: "Procesos mentales", t: "explica sobre las causas y efectos del cambio climático a partir del análisis de climogramas de diferentes lugares a nivel global (ecosistema concreto) y de los niveles atmosféricos y oceánicos de CO₂ en un informe de manera personal mostrando empatía.", c: PASOS,
    l: ["El informe analiza un climograma de un ecosistema concreto.", "El informe incluye datos de niveles atmosféricos u oceánicos de CO₂ del ecosistema seleccionado.", "Identifica la tendencia de CO₂ atmosférico u oceánico en el ecosistema seleccionado (aumento, disminución o estabilidad).", "Relaciona las tendencias de CO₂ con efectos observados en el ecosistema concreto (ej.: blanqueamiento de coral, alteración de ciclos estacionales)."] },
  3: { num: 3, ind: false, rel: 30.5, ct: "Procesos mentales", t: "explica sobre las causas y efectos del cambio climático a partir de un póster digital para concientizar sobre el problema del cambio climático de manera grupal mostrando responsabilidad.", c: ["Percibir y comprender la información de forma clara.", "Identificar las ideas principales.", "Organizar y secuenciar la información.", "Seleccionar un medio de comunicación.", "Explicar."],
    l: ["El póster digital incluye al menos tres causas del cambio climático (ej.: quema de combustibles fósiles, deforestación, ganadería intensiva).", "El póster digital incluye al menos tres efectos del cambio climático (ej.: aumento de temperatura, deshielo, eventos extremos).", "El póster digital presenta datos numéricos o gráficos que respaldan las causas y efectos mencionados.", "El póster digital incluye un mensaje de concientización dirigido a la audiencia.", "El diseño del póster es visualmente organizado (uso de imágenes, colores, texto legible)."] } };
