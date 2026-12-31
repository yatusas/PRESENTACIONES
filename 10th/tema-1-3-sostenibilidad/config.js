/* ================= CONFIG: edita aquí ================= */
const CONFIG = {
  clave: "10th-13",
  colegio: "COLEGIO CLEMENTE ALTHAUS",
  trimestre: "SISTEMAS AMBIENTALES Y SOCIEDADES NM · I TRIMESTRE",
  tema_html: "1.3<br>SOSTENIBILIDAD",
  docente_txt: "Docente: Angelo Gómez Vilca",
  grado_txt: "10th – 2027",
  total_estudiantes: 25,      // para la ruleta y los grupos, si no hay nombres
  numero_grupos: 5,
  estudiantes: [],            // opcional: ["Nombre 1", "Nombre 2", …] (no poner nombres en la versión pública)
  videos: { "s-vid2": ["PCQzjeUYHuA", "Oxcf-H73ECk", "eFEUjSPjq2E"], "s-vid3": ["J6zRYuO3tW4", "yGXUUeFhJ9A", "L575HQgTi_s"], "s-vid5": ["HP3M7970aZY"] },   // los siete del Canva
  metacognicion: [            // las cinco preguntas del Canva
    ["🧠", "¿Qué he aprendido?", "Hoy aprendí que…", "#FF6B6B", "Qué"],
    ["🔍", "¿Cómo lo he aprendido?", "Lo aprendí cuando…", "#9C7BFF", "Cómo"],
    ["🧗", "¿Qué ha sido difícil?", "Lo más difícil fue… y lo resolví…", "#0EA5C6", "Difícil"],
    ["🎁", "¿Para qué ha servido?", "Me sirvió para…", "#E08A00", "Para qué"],
    ["🌍", "¿Dónde lo puedo utilizar?", "Lo puedo usar en…", "#10B981", "Dónde"]],
  titulo_menu: "1.3 · Sostenibilidad",
  separata: "Separata 1.3"
};

/* Las cinco clases del Canva, de 90 minutos cada una con su actividad incluida. */
const CLASES = [
  { t: "Tres dominios", ic: "🌳", c: "#00796B", ini: "s-ini", pts: ["Vivir del interés", "Ambiental", "Social y económica"], prod: ["⚖️", "Análisis crítico", ""],
    lec: [["#00796B", "Sostenibilidad", ["¿Qué relación hay entre la resiliencia de un sistema y su sostenibilidad?", "¿Por qué las soluciones globales no siempre funcionan en un lugar?", "¿Por qué el modelo de círculos superpuestos se llama «débil»?"]],
      ["#303F9F", "Recursos y contaminación", ["¿Por qué las manchas de petróleo son más graves en el Ártico que en los trópicos?", "¿Por qué no basta con tratar con cal los lagos acidificados?", "¿Por qué es difícil predecir cuánto durarán los minerales?"]],
      ["#A14A00", "Sostenibilidad económica", ["¿En qué objetivos sociales pueden fallar los mercados?", "¿Por qué intervienen a veces los gobiernos?", "¿Qué debería considerar un nuevo modelo económico?"]]],
    ticket: ["Capital e interés", "Causas", "Débil y fuerte", "Ambiental", "Social", "Económica"] },
  { t: "Desarrollo y justicia", ic: "🐟", c: "#AD1457", ini: "s-ini2", pts: ["Pesca y colapso", "PIB y PIB verde", "Justicia ambiental"], prod: ["✍️", "Discusión escrita", "una <b>discusión escrita</b> sobre los costos económicos de un ecosistema que colapsó."],
    preg: "Si una industria pesquera gana cada año más dinero, ¿significa que todo va bien?", prop: "explicar el <b>desarrollo sostenible</b>, reconocer por qué el <b>PIB</b> no lo mide todo y discutir qué es la <b>justicia ambiental</b>.",
    rec: [["Talar más de lo que crece un bosque cada año es sostenible.", "f", "Se gasta el capital natural y el bosque se acaba."], ["El modelo de círculos anidados representa la sostenibilidad «fuerte».", "v", "La economía está dentro de la sociedad, y la sociedad dentro del ambiente."], ["El petróleo es un recurso renovable.", "f", "Se repone mucho más lento de lo que se usa."], ["Cuidar una lengua o una creencia es parte de la sostenibilidad social.", "v", "Se centra en que las sociedades y sus culturas sobrevivan."], ["La sostenibilidad económica solo mira las ganancias de hoy.", "f", "También cuida que las generaciones futuras satisfagan sus necesidades."]],
    lec: [["#AD1457", "Desarrollo sostenible", ["¿Qué comisión de la ONU preparó el informe de 1987?", "¿Qué ideas y valores inspira el desarrollo sostenible?", "¿Qué políticas aparecen en la figura 7?"]],
      ["#303F9F", "Colapso y PIB", ["¿Por qué los barcos europeos pescan ahora en África y Sudamérica?", "¿En qué se diferencian el PIB real y el PIB real per cápita?", "¿Por qué el crecimiento del PIB atrae a los políticos?"]],
      ["#4B7A1E", "Justicia ambiental", ["¿Qué necesitan las comunidades para resistir un desarrollo no deseado?", "¿Puede ser sostenible un desarrollo sin equidad?", "¿Qué es la seguridad energética de un país?"]]],
    ticket: ["Desarrollo sostenible", "Sobrepesca", "PIB", "PIB verde", "Justicia ambiental", "Desigualdad"] },
  { t: "Medir la huella", ic: "👣", c: "#303F9F", ini: "s-ini3", pts: ["Indicadores", "Carbono y agua", "Biocapacidad"], prod: ["📊", "Explicación con datos", "una <b>explicación con datos y gráficas</b> sobre la huella ecológica y la de carbono."],
    preg: "¿Cuántos planetas harían falta si todos vivieran como tú?", prop: "explicar cómo los <b>indicadores</b>, las <b>huellas</b> y la <b>biocapacidad</b> muestran si una población vive de forma sostenible.",
    rec: [["El desarrollo sostenible cuida el presente y también a las generaciones futuras.", "v", "Así lo definió el Informe Brundtland en 1987."], ["El bacalao de Terranova se recuperó en los tres años previstos.", "f", "La zona se cerró en 1992 y la recuperación tardó mucho más."], ["El PIB verde resta los costos ambientales.", "v", "Por ejemplo, el cambio climático y la pérdida de biodiversidad."], ["La justicia ambiental solo trata de leyes, no de personas.", "f", "Pide trato justo y participación de todas las personas."], ["No hay suficiente alimento, agua ni energía para todos en la Tierra.", "f", "Sí hay, pero no se distribuyen de manera equitativa."]],
    lec: [["#303F9F", "Escalas e indicadores", ["¿A qué escalas se pueden aplicar los indicadores?", "¿En qué se basa el índice biótico de Trent?", "¿Para qué sirve el índice recíproco de Simpson?"]],
      ["#A14A00", "Las tres huellas", ["¿En qué unidad se mide cada huella?", "¿Qué porcentaje del agua de la Tierra es dulce?", "¿Qué otras opciones de la figura 10 reducen la huella de carbono?"]],
      ["#4B7A1E", "Biocapacidad", ["¿Qué dos cosas hace un área biológicamente productiva?", "¿Qué debe cumplir la huella para ser sostenible?", "¿Qué dos cambios hicieron menos sostenible a Costa Rica?"]]],
    ticket: ["Escalas", "Indicadores", "Huella ecológica", "Huella de carbono", "Huella hídrica", "Biocapacidad"] },
  { t: "Ciencia y ODS", ic: "🃏", c: "#A14A00", ini: "s-ini4", pts: ["Ciencia ciudadana", "Marcos y modelos", "Los 17 ODS"], prod: ["🃏", "Cartas de los ODS", "un <b>juego de cartas</b> con al menos cuatro ODS."],
    preg: "¿Puede una foto tomada con tu celular ayudar a cuidar el planeta?", prop: "explicar cómo la <b>ciencia ciudadana</b> vigila los recursos y qué son los <b>Objetivos de Desarrollo Sostenible</b>, con sus usos y limitaciones.",
    rec: [["La sostenibilidad se puede aplicar desde un individuo hasta el mundo entero.", "v", "También en empresas, comunidades, ciudades y países."], ["Si la huella ecológica es mayor que la biocapacidad, se vive de forma sostenible.", "f", "Es al revés: la huella debe ser menor."], ["La huella de carbono solo cuenta el CO₂.", "f", "También cuenta metano, óxido nitroso, CFC y HFC, en CO₂ equivalente."], ["La huella hídrica incluye el agua usada para producir bienes y servicios.", "v", "Por eso un alimento también tiene huella hídrica."], ["Algunas especies indican si el agua está contaminada.", "v", "Son las especies indicadoras."]],
    lec: [["#A14A00", "Ciencia ciudadana", ["¿Por qué conviene que participe mucha gente?", "¿Qué fases comparten los ciudadanos y los científicos en la figura 13?", "¿Qué es el <i>crowdsourcing</i>?"]],
      ["#0277BD", "Los ODS", ["¿Qué desafíos globales abordan los ODS?", "¿Se aplican solo a los países en desarrollo?", "¿Qué intención tuvieron los países al adoptarlos en 2015?"]]],
    ticket: ["Ciencia ciudadana", "Datos", "Marcos y modelos", "Origen de los ODS", "Los 17 ODS", "Limitaciones"] },
  { t: "Límites y rosquilla", ic: "🍩", c: "#4B7A1E", ini: "s-ini5", pts: ["Nueve límites", "La rosquilla", "Economía circular"], prod: ["🗣️", "Caso de estudio", "una <b>presentación oral</b>, en grupo, sobre un caso de estudio."],
    preg: "¿Es posible que todas las personas vivan bien sin dañar el planeta?", prop: "explicar los <b>límites planetarios</b>, la <b>economía de la rosquilla</b> y la <b>economía circular</b>, con sus usos y limitaciones.",
    rec: [["En la ciencia ciudadana, el público participa en la investigación científica.", "v", "Ayuda a reunir grandes cantidades de datos."], ["La temperatura del agua es un factor biótico.", "f", "Es abiótico: no tiene vida."], ["Hay 17 ODS y se adoptaron en 2015.", "v", "Tienen 169 metas y miran hacia 2030."], ["Los ODS son solo para los países en desarrollo.", "f", "Se relacionan con todos los países."], ["Una limitación de los ODS es que tienden a ignorar los contextos locales.", "v", "También se critica que les faltan datos de apoyo."]],
    lec: [["#4B7A1E", "Límites planetarios", ["¿Qué es el Holoceno?", "¿Qué es el «agua verde»?", "¿Qué institución lideró el equipo que creó el modelo?"]],
      ["#AD1457", "La rosquilla", ["¿De dónde salen los doce aspectos de la base social?", "¿En qué se diferencian una economía regenerativa y una distributiva?", "¿Por qué el dinero no basta para medir este progreso?"]],
      ["#0277BD", "Economía circular", ["¿Qué fundación creó el diagrama de la mariposa?", "¿Qué tipo de energía apoya la economía circular?", "¿Qué significa separar la economía del consumo de recursos finitos?"]]],
    ticket: ["Nueve límites", "Límites cruzados", "Base social", "Techo ecológico", "Economía circular", "La mariposa"] }];

/* Actividades y listas de cotejo: texto del Canva y de la separata 1.3. */
const PM5 = ["Percibir y comprender la información de forma clara.", "Identificar las ideas principales.", "Organizar y secuenciar la información.", "Seleccionar un medio de comunicación."];
const ACT = {
  1: { num: 1, ind: true, rel: 31.5, ct: "Procesos mentales", t: "analizar de forma crítica las amenazas que enfrentan las comunidades locales debido a actividades antropogénicas, desarrollando la capacidad de presentar argumentos equilibrados y llegar a una conclusión razonada sobre su impacto en la sostenibilidad sociocultural y ambiental de manera personal.",
    c: ["Identificar la comunidad, su ubicación geográfica y las principales amenazas externas que enfrenta.", "Determinar 2 argumentos sólidos.", "Identificar 2 contraargumentos concisos.", "Relacionar los argumentos y contraargumentos.", "Analizar el texto a partir de una conclusión."],
    l: ["Identifica una comunidad específica, su ubicación geográfica y al menos dos amenazas externas por actividades antropogénicas (ej.: minería, deforestación, contaminación).", "Presenta dos argumentos sólidos que sustentan por qué las amenazas identificadas afectan la sostenibilidad sociocultural y ambiental en un párrafo (5 líneas máximo).", "Presenta dos contraargumentos concisos que cuestionan o matizan los argumentos planteados en un párrafo (5 líneas máximo).", "Redacta una conclusión razonada que integra ambos lados del análisis y emite una postura fundamentada en un párrafo (3 líneas máximo)."] },
  2: { num: 2, ind: true, rel: 31, ct: "Procesos mentales", t: "discuta las implicaciones económicas del uso insostenible de los recursos naturales, haciendo referencia a un ejemplo de colapso o degradación grave de un ecosistema de manera personal.",
    c: ["Determinar el tema objeto de argumentación (ecosistema colapsado).", "Realizar una introducción (demostrar comprensión de conceptos y terminología del curso).", "Formular un argumento y un contraargumento con ejemplos concretos.", "Realizar un análisis a modo de conclusión."],
    l: ["Determina un ecosistema colapsado o degradado como tema central del análisis (ej.: pesquería de bacalao, Mar de Aral, deforestación amazónica).", "Redacta una introducción que demuestra comprensión de conceptos clave (desarrollo sostenible, PIB, PIB verde, externalidad económica).", "Formula un argumento con un ejemplo que sustente las implicaciones económicas negativas del uso insostenible (ej.: pérdida de empleos, subsidios millonarios).", "Formula un contraargumento con un ejemplo concreto que presente beneficios económicos a corto plazo (ej.: aumento del PIB regional, generación temporal de empleo).", "Realiza un análisis equilibrado a modo de conclusión, contrastando los argumentos y contraargumentos presentados."] },
  3: { num: 3, ind: true, rel: 35, ct: "Procesos mentales", t: "explica sobre la huella ecológica y de carbono a partir del cálculo y análisis de datos y gráficas de manera personal mostrando compromiso.",
    c: [...PM5, "Explicar."],
    l: ["Percibí y comprendí la información de forma clara.", "Identifiqué las ideas principales.", "Organicé y secuencié la información.", "Seleccioné un medio de comunicación.", "Expliqué la huella ecológica y la de carbono a partir del cálculo y análisis de datos y gráficas."] },
  4: { num: 4, ind: true, rel: 46, ct: "Procesos mentales", t: "explica sobre los Objetivos de Desarrollo Sostenible (ODS) a partir de la elaboración de <i>play cards</i> (juego de cartas) de manera personal mostrando compromiso.",
    c: [...PM5, "Explicar."],
    l: ["Elabora al menos 4 cartas (<i>play cards</i>) relacionadas con los ODS.", "Cada carta incluye el número y nombre del ODS correspondiente.", "Cada carta describe una meta o indicador específico del ODS seleccionado.", "Cada carta incluye una imagen, ícono o dibujo representativo del ODS.", "Las cartas presentan información precisa y actualizada sobre los ODS.", "El diseño de las cartas es ordenado, legible y permite su uso en un juego."] },
  5: { num: 5, ind: false, rel: 30, min: 3, minT: "cada exposición", ct: "Procesos mentales", t: "explica sobre los límites planetarios, el modelo de economía de la rosquilla y la economía circular analizando un caso de estudio a través de una presentación oral de manera grupal.",
    c: [...PM5, "Explicar."],
    l: ["Define correctamente el concepto de límites planetarios, el modelo de la economía de la rosquilla o el concepto de economía circular.", "Selecciona un caso de estudio concreto (ej.: gestión de residuos en una ciudad, producción textil, agricultura).", "Analiza el caso de estudio aplicando al menos dos conceptos (límites planetarios, economía de la rosquilla o economía circular).", "Todos los integrantes del grupo participan en la presentación oral."] } };
