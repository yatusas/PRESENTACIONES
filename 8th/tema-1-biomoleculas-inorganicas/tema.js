/* Tema 1 · Biomoléculas inorgánicas. Contenido: separata 1 (sin guía de laboratorio). */

/* ---------- ruta y lectura ---------- */
$$("[data-ir]").forEach(b => b.addEventListener("click", e => { st(e); irA(b.dataset.ir); }));
$$("[data-tm]").forEach(b => b.addEventListener("click", e => { st(e); fijar(+b.dataset.tm * 60); $("#tmGrande").classList.add("on"); SND.pop(); }));
/* ---------- 1.1 propiedades: [nombre, corto, color, consiste, por qué, ejemplo, escena] ---------- */
const mol = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})"><use href="#h2o"/></g>`;
const P_ESC = [
  /* cohesión: columna de agua en el tallo */
  `<rect width="440" height="350" fill="#F1F8E9"/><path d="M220 350 V20" stroke="#AED581" stroke-width="150"/><path d="M145 0 V350 M295 0 V350" stroke="#558B2F" stroke-width="7"/><path d="M295 90 Q390 60 420 10 Q330 10 295 90Z M145 60 Q60 40 26 -4 Q120 -10 145 60Z" fill="#7CB342"/><rect x="175" width="90" height="350" fill="#E1F5FE"/><g class="columna">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M220 ${i * 88 + 30} V${i * 88 + 62}" stroke="#E65100" stroke-width="5" stroke-dasharray="4 7" stroke-linecap="round"/>` + mol(220, i * 88 + 2, 1.05)).join("")}</g><path class="flota" d="M350 260 V170 M330 192 L350 168 L370 192" class="lin" fill="none" stroke="#0277BD" stroke-width="9" stroke-linecap="round"/><text x="367" y="292" text-anchor="middle" font-size="18" fill="#01579B">sube sin</text><text x="367" y="313" text-anchor="middle" font-size="18" fill="#01579B">romperse</text>`,
  /* adhesión */
  `<rect width="440" height="350" fill="#E8F5E9"/><rect x="0" width="96" height="350" fill="#A5D6A7"/><path d="M96 0 V350" stroke="#2E7D32" stroke-width="7"/><g font-size="30" fill="#1B5E20" text-anchor="middle">${[50, 110, 170, 230, 290].map((y, i) => `<text x="72" y="${y + 10}">${i % 2 ? "+" : "−"}</text>`).join("")}</g>${[50, 110, 170, 230, 290].map((y, i) => `<g class="pega" style="animation-delay:${i * .15}s">${i % 2 ? mol(150, y, 1.05, -90) : mol(150, y, 1.05, 90)}<path d="M${i % 2 ? 126 : 108} ${y} h-${i % 2 ? 22 : 6}" stroke="#E65100" stroke-width="5" stroke-dasharray="4 6"/></g>`).join("")}<text x="48" y="336" text-anchor="middle" font-size="15" fill="#1B5E20">pared</text><text x="310" y="150" text-anchor="middle" font-size="20" fill="#01579B">El agua se pega</text><text x="310" y="176" text-anchor="middle" font-size="20" fill="#01579B">a la pared del conducto</text>`,
  /* capilaridad */
  `<rect width="440" height="350" fill="#FFFDE7"/><path d="M40 240 V320 H400 V240" fill="none" stroke="#607D8B" stroke-width="8"/><rect x="44" y="258" width="352" height="58" fill="#4FC3F7"/>${[[90, 58, 60], [200, 30, 120], [300, 13, 205]].map(([x, w, h], i) => `<rect x="${x}" y="30" width="${w}" height="270" fill="#fff" opacity=".7"/><rect class="capi" x="${x}" y="${258 - h}" width="${w}" height="${h + 42}" fill="url(#gAgua)" style="transform-origin:0 300px;animation-delay:${i * .3}s"/><path d="M${x} 28 V300 M${x + w} 28 V300" stroke="#455A64" stroke-width="5"/>`).join("")}<text x="220" y="346" text-anchor="middle" font-size="18" fill="#01579B">En el tubo más fino sube más</text>`,
  /* tensión superficial */
  `<rect width="440" height="350" fill="#E0F7FA"/><path d="M0 200 H96 Q118 200 126 214 Q134 200 156 200 H284 Q306 200 314 214 Q322 200 344 200 H440 V350 H0Z" fill="url(#gAgua)"/><path d="M0 200 H96 Q118 200 126 214 Q134 200 156 200 H284 Q306 200 314 214 Q322 200 344 200 H440" fill="none" stroke="#01579B" stroke-width="6"/><g class="late" style="transform-origin:220px 205px"><ellipse cx="220" cy="142" rx="66" ry="15" fill="#4E342E"/><circle cx="292" cy="138" r="14" fill="#3E2723"/><path d="M304 130 l22 -16 M306 138 l24 -4" stroke="#3E2723" stroke-width="4"/><path d="M188 146 Q150 118 126 210 M252 146 Q290 118 314 210 M205 152 Q188 168 178 196 M236 152 Q252 168 262 196" fill="none" stroke="#3E2723" stroke-width="6" stroke-linecap="round"/></g>${[60, 140, 220, 300, 380].map(x => mol(x, 246, .7)).join("")}<g stroke="#FFEB3B" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 9">${[86, 166, 246, 326].map(x => `<path d="M${x} 246 H${x + 28}"/>`).join("")}</g><text x="220" y="322" text-anchor="middle" font-size="18" fill="#fff">Se atraen hacia los lados y hacia abajo</text>`,
  /* calor específico */
  `<rect width="440" height="350" fill="#FFF8E1"/><g class="gira" style="transform-origin:92px 78px"><circle cx="92" cy="78" r="38" fill="#FFB300"/><path d="M92 26 V10 M92 130 V146 M40 78 H24 M144 78 H160 M55 41 L44 30 M129 115 L140 126 M129 41 L140 30 M55 115 L44 126" stroke="#FFB300" stroke-width="9" stroke-linecap="round"/></g><path class="flujo" d="M140 128 L190 196" stroke="#FF6F00" style="stroke-width:7"/><path class="flujo" d="M104 150 L128 206" stroke="#FF6F00" style="stroke-width:7"/><path class="ola" d="M-60 230 q30 -22 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V350 H-60Z" fill="url(#gAgua)"/><rect x="330" y="50" width="34" height="190" rx="17" fill="#fff" stroke="#78909C" stroke-width="5"/><circle cx="347" cy="252" r="28" fill="#E53935" stroke="#78909C" stroke-width="5"/><rect class="tibio" x="340" y="150" width="14" height="96" fill="#E53935"/><text x="160" y="300" text-anchor="middle" font-size="20" fill="#fff">Mucho calor, poco cambio</text><text x="347" y="38" text-anchor="middle" font-size="15" fill="#B71C1C">4,18 J por g y °C</text>`,
  /* calor de vaporización */
  `<rect width="440" height="350" fill="#E3F2FD"/><path d="M0 240 Q110 222 220 240 T440 240 V350 H0Z" fill="#D9A07A"/><path d="M0 240 Q110 222 220 240 T440 240" fill="none" stroke="#A1674A" stroke-width="6"/>${[70, 170, 270, 370].map((x, i) => `<use href="#gota" transform="translate(${x} 226) scale(1.35)"/><g class="vapor" style="animation-delay:${i * .5}s">${mol(x, 170, .75, 20 * i)}</g><path class="flujo" d="M${x} 320 V262" stroke="#E53935" style="stroke-width:7"/>`).join("")}<text x="220" y="344" text-anchor="middle" font-size="18" fill="#5D2E17">El agua absorbe el calor de la piel</text>`,
  /* poder disolvente: O hacia Na+, H hacia Cl− */
  `<rect width="440" height="350" fill="#E1F5FE"/>${[[115, 160, "#7E57C2", "Na⁺", 90 + 90], [325, 160, "#2E7D32", "Cl⁻", 0]].map(([cx, cy, c, t, g], k) => `<g class="gira" style="transform-origin:${cx}px ${cy}px;animation-duration:26s${k ? ";animation-direction:reverse" : ""}">${[0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180, x = cx + 78 * Math.sin(r), y = cy - 78 * Math.cos(r); return mol(x.toFixed(1), y.toFixed(1), .85, a + (k ? 0 : 180)); }).join("")}</g><circle cx="${cx}" cy="${cy}" r="33" fill="${c}"/><text x="${cx}" y="${cy + 9}" text-anchor="middle" font-size="25" fill="#fff">${t}</text>`).join("")}<text x="220" y="312" text-anchor="middle" font-size="18" fill="#01579B">Los polos del agua rodean y separan</text><text x="220" y="335" text-anchor="middle" font-size="18" fill="#01579B">las partículas con carga</text>`];
const PROP = [
  ["🔗", "Cohesión", "#1565C0", "Las moléculas de agua se atraen entre sí.", "Forman puentes de hidrógeno unas con otras.", "El agua sube por el tallo como una columna que no se rompe."],
  ["🧲", "Adhesión", "#2E7D32", "El agua se pega a otras superficies, como vidrio o papel.", "Sus polos son atraídos por las cargas de esas superficies.", "El agua se pega a las paredes de los conductos de las plantas."],
  ["🌱", "Capilaridad", "#00838F", "El agua sube por tubos o poros muy finos.", "La adhesión la jala por las paredes y la cohesión arrastra al resto.", "El agua avanza por los poros del suelo hasta las raíces."],
  ["🦟", "Tensión superficial", "#4E342E", "La superficie resiste como una lámina elástica.", "Las moléculas de la superficie se atraen con fuerza hacia los lados y hacia abajo.", "El insecto zapatero camina sobre el agua."],
  ["🌊", "Alto calor específico", "#EF6C00", "Necesita mucho calor para calentarse: 4,18 J por gramo y por cada °C.", "Parte del calor se gasta en romper puentes de hidrógeno.", "La temperatura del cuerpo y del mar cambia poco."],
  ["💦", "Alto calor de vaporización", "#C62828", "Para evaporarse, absorbe mucho calor de donde está.", "Deben romperse los puentes de hidrógeno para que las moléculas escapen.", "El sudor se evapora y enfría la piel."],
  ["🧂", "Poder disolvente", "#7E57C2", "Disuelve sales, azúcares y otras sustancias polares, pero no las grasas.", "Sus polos rodean y separan las partículas con carga.", "La sangre transporta glucosa y minerales disueltos."]];
const tiles7 = a => a.map(x => `<div class="tile" style="--c:${x[2]}"><span class="e">${x[0]}</span>${x[1]}</div>`).join("");
$("#propT").innerHTML = tiles7(PROP);
crearPestanas($("#s-prop"), "#propT .tile", i => { const x = PROP[i];
  $("#propE").innerHTML = x ? `<svg viewBox="0 0 440 350" width="440" height="350" aria-hidden="true">${P_ESC[i]}</svg>` : `<div class="vacio"><svg width="220" height="200" viewBox="-60 -45 120 100" class="flota"><use href="#h2o" transform="scale(1.6)"/></svg></div>`;
  $("#propX").innerHTML = x ? `<h3 style="color:${x[2]}">${x[0]} ${x[1]}</h3><div class="q" style="--c:${x[2]}"><b>¿En qué consiste?</b>${x[3]}</div><div class="q" style="--c:${x[2]}"><b>¿Por qué ocurre?</b>${x[4]}</div><div class="q" style="--c:${x[2]}"><b>En los seres vivos</b>${x[5]}</div>` : `<h3 style="color:#0277BD">Todas nacen de los puentes de hidrógeno</h3><p class="pista" style="font-size:19px">Toca una propiedad o pulsa → para verla en movimiento.</p>`; });

const claves = Object.fromEntries(PROP.map((x, i) => ["p" + i, x[1]]));
RESET["s-quizagua"] = crearQuiz($("#qzAgua"), PROP.map((x, i) => [x[5].replace("El agua se pega a las paredes", "El agua se pega a las paredes"), "p" + i, `${x[1]}: ${x[3].charAt(0).toLowerCase() + x[3].slice(1)}`]), claves, "Lee el ejemplo y elige la propiedad principal:");

const EXP = [["🔗", "Cohesión", "#1565C0", "Moneda, gotero, agua y alcohol", "Coloca gotas, una por una, sobre la moneda.", "Número de gotas que soporta con cada líquido"],
  ["🧲", "Adhesión", "#2E7D32", "Dos vasos, agua y un cordel de algodón de 40 cm", "Une los vasos con el cordel tenso e inclina el vaso lleno.", "Camino del agua con el cordel seco y con el cordel mojado"],
  ["🌱", "Capilaridad", "#00838F", "Papel toalla, servilleta y cartulina en tiras, agua con colorante y regla", "Introduce 1 cm de cada tira en el agua.", "Altura (mm) que alcanza el agua cada 2 minutos"],
  ["🦟", "Tensión superficial", "#4E342E", "Vaso con agua, clips, papel toalla y detergente", "Apoya un clip sobre un trozo de papel que flote y espera a que el papel se hunda.", "Qué ocurre con el clip antes y después de una gota de detergente"],
  ["🌊", "Alto calor específico", "#EF6C00", "100 g de agua, 100 g de arena seca, dos vasos iguales y termómetro", "Deja ambos vasos al sol.", "Temperatura de cada vaso cada 5 minutos, durante 20 minutos"],
  ["💦", "Alto calor de vaporización", "#C62828", "Dos termómetros, algodón, agua y un cartón para abanicar", "Cubre un termómetro con algodón húmedo y el otro con algodón seco; abanica ambos.", "Temperatura de cada termómetro cada 2 minutos"],
  ["🧂", "Poder disolvente", "#7E57C2", "Dos vasos con agua y dos con aceite, sal y azúcar", "Agrega una cucharadita de sal o de azúcar a cada vaso y agita.", "Qué sustancias desaparecen y cuáles quedan en el fondo"]];
$("#expT").innerHTML = tiles7(EXP);
crearPestanas($("#s-exp"), "#expT .tile", i => { const x = EXP[i];
  $("#expX").innerHTML = x ? `<div class="exp3">${[["🧰", "Materiales", x[3]], ["🧪", "Prueba posible", x[4]], ["📋", "¿Qué debes registrar?", x[5]]].map(([e, t, d]) => `<div style="--c:${x[2]}"><span>${e}</span><b>${t}</b>${d}</div>`).join("")}</div>` : `<div class="vacio" style="height:300px"><p class="pista" style="font-size:22px">Toca una propiedad o pulsa «🎲 Sortear prueba».</p></div>`; });
$("#expAzar").addEventListener("click", e => { st(e); paso = azar(7) + 1; pintarPasos(); SND.ok(); });

/* ---------- 1.2 minerales ---------- */
RESET["s-min"] = crearClasifica($("#clMin"), [["Calcio", "m"], ["Sodio", "m"], ["Potasio", "m"], ["Magnesio", "m"], ["Hierro", "o"], ["Zinc", "o"], ["Yodo", "o"]], { m: "Más de 100 mg al día", o: "Oligoelementos: muy poca cantidad" });
$("#iones").innerHTML = [["Na⁺", 40, 56, "#7E57C2"], ["K⁺", 104, 112, "#00838F"], ["Cl⁻", 146, 54, "#2E7D32"], ["Ca²⁺", 206, 108, "#6D4C41"], ["Na⁺", 246, 52, "#7E57C2"]].map(([t, x, y, c], i) => `<g class="flota" style="animation-delay:${-i * .7}s"><circle cx="${x}" cy="${y}" r="22" fill="${c}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" fill="#fff">${t}</text></g>`).join("");

/* [símbolo, nombre, color, función, alimentos, deficiencia, 9–13, 14–18, x, y, lugar, íconos] */
const MIN = [
  ["Ca", "Calcio", "#6D4C41", "Forma huesos y dientes; ayuda a contraer los músculos.", "Leche, queso, yogur, ajonjolí, brócoli", "Huesos débiles y, con los años, osteoporosis", "1300 mg", "1300 mg", 81, 270, "huesos", "🥛🧀🥦"],
  ["Fe", "Hierro", "#C62828", "Forma la hemoglobina, que lleva el oxígeno.", "Sangrecita, bazo, hígado, anchoveta, carnes, menestras", "Anemia: cansancio, palidez y falta de concentración", "8 mg", "V: 11 mg · M: 15 mg", 112, 118, "sangre", "🐟🥩🍲"],
  ["Zn", "Zinc", "#00838F", "Ayuda a crecer, a cicatrizar y a las defensas.", "Carnes, hígado, maní, menestras", "Crecimiento lento, heridas que tardan en sanar", "8 mg", "V: 11 mg · M: 9 mg", 51, 150, "piel", "🥩🥜🍲"],
  ["I", "Yodo", "#7E57C2", "Forma las hormonas de la tiroides, que regulan el crecimiento.", "Sal yodada, pescados, mariscos, algas, leche", "Bocio: la tiroides aumenta de tamaño", "120 µg", "150 µg", 100, 70, "tiroides", "🧂🐟🦐"],
  ["Mg", "Magnesio", "#2E7D32", "Ayuda a obtener energía; participa en músculos y nervios.", "Hojas verdes, menestras, maní, granos enteros", "Temblores y espasmos musculares", "240 mg", "V: 410 mg · M: 360 mg", 149, 130, "músculos", "🥬🥜🌾"],
  ["K", "Potasio", "#EF6C00", "Equilibra el agua; participa en nervios y músculos.", "Plátano de isla, palta, papa, menestras, frutas", "Debilidad muscular y calambres", "V: 2500 mg · M: 2300 mg", "V: 3000 mg · M: 2300 mg", 119, 290, "músculos", "🍌🥑🥔"],
  ["Na", "Sodio", "#1565C0", "Equilibra el agua; transmite los impulsos nerviosos.", "Sal, pan, queso, aceitunas", "Mareos y calambres. En exceso, sube la presión.", "1200 mg", "1500 mg", 100, 30, "nervios", "🧂🍞🧀"]];
$("#minT").innerHTML = MIN.map(m => `<div class="tile" style="--c:${m[2]}"><span class="sim">${m[0]}</span>${m[1]}</div>`).join("");
crearPestanas($("#s-esenc"), "#minT .tile", i => { const m = MIN[i], g = $("#minP");
  g.style.opacity = m ? 1 : 0; if (m) { g.setAttribute("transform", `translate(${m[8]} ${m[9]})`); $$("circle", g).forEach((c, k) => c.setAttribute(k ? "fill" : "stroke", m[2])); }
  $("#minX").innerHTML = m ? `<div class="minH" style="--c:${m[2]}"><b>${m[1]}</b><span>${m[11]}</span><small>señala: ${m[10]}</small></div>
    <div class="min3">${[["💪", "¿Para qué sirve?", m[3]], ["🍽️", "¿Qué alimentos lo tienen?", m[4]], ["⚠️", "¿Qué pasa si falta?", m[5]]].map(([e, t, d]) => `<div style="--c:${m[2]}"><b>${e} ${t}</b>${d}</div>`).join("")}</div>
    <div class="minD" style="--c:${m[2]}"><b>${/K|Na/.test(m[0]) ? "Ingesta adecuada al día" : "Cantidad diaria recomendada"}</b><span><small>9 a 13 años</small>${m[6]}</span><span><small>14 a 18 años</small>${m[7]}</span></div>`
    : `<div class="vacio" style="height:360px"><p class="pista" style="font-size:22px">Toca un mineral para ver dónde actúa, en qué alimentos está y qué pasa si falta.</p></div>`; });

const mk = Object.fromEntries(MIN.map(m => [m[0], m[1]]));
RESET["s-quizmin"] = crearQuiz($("#qzMin"), [
  ["Si falta, los huesos se debilitan y, con los años, aparece la osteoporosis.", "Ca", "El calcio forma huesos y dientes."],
  ["Si falta, hay cansancio, palidez y falta de concentración.", "Fe", "El hierro forma la hemoglobina; su falta causa anemia."],
  ["Si falta, las heridas tardan en sanar y se crece lentamente.", "Zn", "El zinc ayuda a crecer, a cicatrizar y a las defensas."],
  ["Si falta, la tiroides aumenta de tamaño: es el bocio.", "I", "El yodo forma las hormonas de la tiroides."],
  ["Está en las hojas verdes y los granos enteros. Si falta, hay temblores y espasmos.", "Mg", "El magnesio participa en músculos y nervios."],
  ["Está en el plátano de isla, la palta y la papa. Si falta, hay debilidad muscular y calambres.", "K", "El potasio participa en nervios y músculos."],
  ["Está en la sal, el pan y las aceitunas. En exceso, sube la presión.", "Na", "El sodio equilibra el agua y transmite los impulsos nerviosos."]], mk, "¿De qué mineral se trata?");

/* anemia: dos vasos sanguíneos */
function vaso(n, c, dur){ const cel = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="25" ry="18" fill="${c}" stroke="#B71C1C" stroke-width="3"/><ellipse rx="11" ry="7" fill="#fff" opacity=".35"/><circle cx="-13" cy="-15" r="7" fill="#42A5F5"/><circle cx="-3" cy="-18" r="7" fill="#42A5F5"/></g>`;
  const pos = n === 8 ? [[30, 50], [95, 100], [150, 48], [215, 98], [270, 50], [330, 102], [390, 50], [450, 100]] : [[70, 60], [230, 98], [390, 56]];
  const fila = pos.map(p => cel(...p)).join(""); return `<rect y="12" width="480" height="126" fill="#FFEBEE"/><g class="rio" style="animation-duration:${dur}s">${fila}<g transform="translate(-480 0)">${fila}</g></g><path d="M0 12 H480 M0 138 H480" stroke="#C62828" stroke-width="8"/>`; }
$("#vas1").innerHTML = vaso(8, "#E53935", 7); $("#vas2").innerHTML = vaso(3, "#EF9A9A", 7);

/* tabla 4: barras por mineral */
const T4 = [["Sangrecita de pollo cocida",60,14,29.5,null],["Bazo de res",60,7,28.7,2.11],["Hígado de pollo",80,11,8.56,3.07],["Carne de res",90,16,3.4,4.32],["Carne de pollo",90,12,1.5,1.54],["Anchoveta",90,77,3.04,1.72],["Huevo sancochado",50,44,3.04,1.61],["Leche evaporada entera",100,231,null,.77],["Yogur de leche entera",150,121,.05,.59],["Queso fresco de vaca",30,783,1.3,null],["Lentejas cocidas",150,43,1.7,1.27],["Frejol canario cocido",150,45,1.6,1.06],["Quinua cocida",150,27,1.6,null],["Papa blanca",150,9,.5,.29],["Camote amarillo",120,41,.43,.4],["Espinaca",50,234,4.3,.53],["Brócoli",80,93,.84,.41],["Palta fuerte",50,11,.49,.63],["Plátano de isla",120,9,.3,.13],["Maní tostado",30,48,2.2,3.31],["Semilla de ajonjolí",10,975,14.55,7.75]];
const T4M = [["Hierro", 3, "#C62828", 2], ["Calcio", 2, "#6D4C41", 0], ["Zinc", 4, "#00838F", 2]];
const num = (v, d) => v.toFixed(d).replace(".", ",");
/* práctica de cálculo */
const CP = [["una persona de 12 años", { Hierro: 8, Calcio: 1300, Zinc: 8 }], ["un varón de 15 años", { Hierro: 11, Calcio: 1300, Zinc: 11 }], ["una mujer de 15 años", { Hierro: 15, Calcio: 1300, Zinc: 9 }]];
let cr = null;
function nuevoCalc(){ let f, m; do { f = T4[azar(T4.length)]; m = T4M[azar(3)]; } while (f[m[1]] == null || f[0] === "Anchoveta" || f[m[1]] < .4 || (cr && cr.f === f));
  const p = CP[azar(3)]; cr = { f, m, p }; pintarCalc(false); }
function pintarCalc(ver){ const { f, m, p } = cr, v = f[m[1]], por = f[1], q = v * por / 100, dq = q < 1 ? 2 : 1, qr = +q.toFixed(dq), rec = p[1][m[0]], pct = qr / rec * 100, pt = pct < 1 ? num(pct, 1) : Math.round(pct);
  $("#calcR").innerHTML = `<b class="mini">🎯 Ahora tú</b><div class="calE"><b>${por} g</b> de <b>${f[0].charAt(0).toLowerCase() + f[0].slice(1)}</b><br>¿Cuánto <b style="color:${m[2]}">${m[0].toLowerCase()}</b> aportan y qué porcentaje cubren en <b>${p[0]}</b>?</div>
    <div class="calD"><span><small>en 100 g</small>${num(v, m[3])} mg</span><span><small>porción</small>${por} g</span><span><small>necesita al día</small>${rec} mg</span></div>
    <div class="calS">${ver ? `<div>${num(v, m[3])} × ${por} ÷ 100 = <b>${num(qr, dq)} mg</b></div><div>${num(qr, dq)} ÷ ${rec} × 100 = <b>${pt} %</b></div><div class="medidor"><i style="width:${Math.min(100, pct)}%;background:${m[2]}"></i><span>${pt} %</span></div>` : `<p class="pista" style="font-size:18px">Resuélvelo en tu cuaderno y luego compara.</p>`}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto"><button class="btn lleno" id="calV">${ver ? "🙈 Ocultar" : "👁 Ver solución"}</button><button class="btn" id="calN">🎲 Otro alimento</button></div>`;
  $("#calV").addEventListener("click", e => { st(e); pintarCalc(!ver); ver ? SND.pop() : SND.ok(); }); $("#calN").addEventListener("click", e => { st(e); nuevoCalc(); SND.pop(); }); }
RESET["s-calc"] = nuevoCalc; nuevoCalc();

/* ---------- 1.3 gases ---------- */
$("#aire100").innerHTML = Array.from({ length: 100 }, (_, i) => { const x = 20 + (i % 10) * 38, y = 24 + Math.floor(i / 10) * 32, c = i < 78 ? "#90A4AE" : i < 99 ? "#1E88E5" : "#ECEFF1"; return `<circle cx="${x}" cy="${y}" r="13" fill="${c}"${i === 99 ? ' stroke="#B0BEC5" stroke-width="2"' : ""}/>`; }).join("") + `<circle cx="362" cy="312" r="2.6" fill="#D84315"/>`;
$("#vO2").innerHTML = [0, 1, 2].map(i => `<g class="vg" style="animation-delay:${-i * 1.1}s"><circle cx="-9" cy="104" r="12" fill="#1E88E5" stroke="#fff" stroke-width="2"/><circle cx="9" cy="104" r="12" fill="#1E88E5" stroke="#fff" stroke-width="2"/></g>`).join("");
$("#vCO2").innerHTML = [0, 1, 2].map(i => `<g class="vg" style="animation-delay:${-i * 1.1}s"><circle cx="-15" cy="232" r="9" fill="#BCAAA4" stroke="#fff" stroke-width="2"/><circle cx="15" cy="232" r="9" fill="#BCAAA4" stroke="#fff" stroke-width="2"/><circle cx="0" cy="232" r="12" fill="#5D4037" stroke="#fff" stroke-width="2"/></g>`).join("");

/* levadura */
const co2 = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-14" r="9" fill="#BCAAA4"/><circle cx="14" r="9" fill="#BCAAA4"/><circle r="12" fill="#5D4037"/></g>`, o2 = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="-9" r="12" fill="#1E88E5" stroke="#fff" stroke-width="2"/><circle cx="9" r="12" fill="#1E88E5" stroke="#fff" stroke-width="2"/></g>`;
function lvEscena(v){ const r = v !== 2;
  return `<rect width="470" height="395" rx="20" fill="${r ? "#E3F2FD" : "#FFF3E0"}"/><g class="respira" style="transform-origin:235px 200px"><use href="#lev" transform="translate(222 208) scale(3.6)"/></g>
  <text x="225" y="172" text-anchor="middle" font-size="19" fill="#BF360C">levadura</text><text x="225" y="216" text-anchor="middle" font-size="34">${r ? "⚡⚡⚡" : "⚡"}</text><text x="225" y="246" text-anchor="middle" font-size="16" fill="#BF360C">${r ? "mucha energía" : "poca energía"}</text>
  <text x="66" y="352" text-anchor="middle" font-size="17" fill="#6D4C41">1 glucosa</text><g class="entraL"><path d="M66 280 l24 14 v28 l-24 14 l-24 -14 v-28z" fill="#FFD54F" stroke="#F57F17" stroke-width="4"/></g>
  ${r ? `<text x="66" y="38" text-anchor="middle" font-size="19" fill="#1565C0">6 O₂</text><g class="entraL">${[0, 1, 2, 3, 4, 5].map(i => o2(40 + (i % 2) * 52, 66 + Math.floor(i / 2) * 34)).join("")}</g>` : `<text x="70" y="60" text-anchor="middle" font-size="19" fill="#C62828">0 O₂</text><g class="late" style="transform-origin:70px 110px">${o2(70, 110)}<path d="M44 84 L96 136" stroke="#C62828" stroke-width="7" stroke-linecap="round"/></g>`}
  <text x="402" y="38" text-anchor="middle" font-size="19" fill="#5D4037">${r ? "6 CO₂" : "2 CO₂"}</text><g class="saleL">${Array.from({ length: r ? 6 : 2 }, (_, i) => co2(376 + (i % 2) * 54, 66 + Math.floor(i / 2) * 34)).join("")}</g>
  <g class="saleL">${r ? `<text x="402" y="352" text-anchor="middle" font-size="17" fill="#0277BD">6 H₂O</text>${[0, 1, 2, 3, 4, 5].map(i => mol(368 + (i % 3) * 36, 278 + Math.floor(i / 3) * 34, .52)).join("")}` : `<text x="402" y="352" text-anchor="middle" font-size="17" fill="#6A1B9A">2 etanol</text>${[0, 1].map(i => `<rect x="${362 + i * 46}" y="286" width="34" height="42" rx="9" fill="#CE93D8" stroke="#6A1B9A" stroke-width="3"/>`).join("")}`}</g>`; }
$$(".lvB").forEach(b => b.addEventListener("click", e => { st(e); paso = +b.dataset.v; pintarPasos(); SND.pop(); }));
HOOK["s-levadura"] = p => { $$(".lvB").forEach(b => b.classList.toggle("lleno", +b.dataset.v === p));
  $("#lvSvg").innerHTML = p === 0 ? `<rect width="470" height="395" rx="20" fill="#FFF8E1"/>${[[110, 110], [330, 90], [220, 200], [100, 300], [350, 290]].map(([x, y], i) => `<g class="flota" style="animation-delay:${-i * .6}s"><use href="#lev" transform="translate(${x} ${y}) scale(1.7)"/></g>`).join("")}` : p === 3 ? [1, 2].map((v, i) => `<g transform="translate(0 ${i * 200}) scale(.49)">${lvEscena(v)}</g><text x="244" y="${i * 200 + 90}" font-size="21" fill="${i ? "#EF6C00" : "#1565C0"}">${i ? "Fermentación" : "Respiración celular"}</text>`).join("") : lvEscena(p);
  $("#lvX").innerHTML = p === 0 ? `<p class="pista" style="font-size:21px;margin-top:120px;text-align:center">¿Qué crees que hace la levadura cuando no hay oxígeno?<br>Elige una opción o pulsa →</p>`
    : p === 1 ? `<div class="lvC" style="--c:#1565C0"><h3>Respiración celular</h3><p>Cuando la levadura <b>usa O<sub>2</sub></b>.</p><div class="eq">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> →<br>6 CO<sub>2</sub> + 6 H<sub>2</sub>O + energía</div></div>`
    : p === 2 ? `<div class="lvC" style="--c:#EF6C00"><h3>Fermentación</h3><p><b>No necesita O<sub>2</sub></b>.</p><div class="eq">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> →<br>2 CO<sub>2</sub> + 2 C<sub>2</sub>H<sub>5</sub>OH (etanol) + energía</div></div>`
    : `<b class="mini">Por cada molécula de glucosa</b><table class="t5"><tr><th></th><th style="background:#1565C0">Respiración celular</th><th style="background:#EF6C00">Fermentación</th></tr><tr><td>Oxígeno que consume</td><td>6 O₂</td><td>Ninguno</td></tr><tr><td>CO₂ que produce</td><td>6 CO₂</td><td>2 CO₂</td></tr><tr><td>Otros productos</td><td>Agua</td><td>Etanol (alcohol)</td></tr><tr><td>Energía que obtiene</td><td>Mucha</td><td>Poca</td></tr></table>`; };

/* temperatura: solo las tres ideas de la separata (frío = lenta · 30–35 °C = crece mejor · muy caliente = muere) */
function pintarTemp(){ const m = +$("#tpR").value;
  const c = ["#0277BD", "#2E7D32", "#C62828"][m]; $("#tpN").textContent = ["frío", "30 a 35 °C", "muy caliente"][m]; $("#tpN").style.color = c;
  $("#tpT").style.color = c; $("#tpT").innerHTML = ["❄️ En frío trabaja lentamente.", "✅ Entre 30 y 35 °C crece mejor.", "☠️ El agua muy caliente la mata."][m];
  const n = [3, 14, 0][m], dur = [4.5, 1.8, 1][m];
  $("#tpSvg").innerHTML = `<path d="M130 20 V80 L50 246 Q42 270 66 270 H418 Q442 270 434 246 L354 80 V20" fill="#F5FBFF" stroke="#78909C" stroke-width="6"/><path d="M107 130 L52 246 Q46 266 66 266 H418 Q438 266 432 246 L377 130Z" fill="${c}" opacity=".18"/>
    ${Array.from({ length: n }, (_, i) => `<circle class="bur2" cx="${110 + (i * 83) % 270}" cy="236" r="${6 + i % 4 * 2}" fill="#fff" stroke="${c}" stroke-width="3" style="animation-duration:${dur}s;animation-delay:${-(i * .37) % dur}s"/>`).join("")}
    ${[[120, 232], [190, 244], [262, 228], [330, 244], [386, 236]].map(([x, y], i) => `<g class="${m === 2 ? "" : "flota"}" style="animation-delay:${-i * .5}s;${m === 2 ? "filter:grayscale(1);opacity:.6" : ""}"><use href="#lev" transform="translate(${x} ${y}) scale(.75) rotate(${m === 2 ? 180 : 0})"/></g>`).join("")}`; }
$("#tpR").addEventListener("input", pintarTemp); $("#tpR").addEventListener("change", e => e.target.blur());
RESET["s-actlev"] = () => { $("#tpR").value = 0; pintarTemp(); }; pintarTemp();

RESET["s-vari"] = crearClasifica($("#clVar"), [["Horas de luz", "i"], ["Altura (cm)", "d"], ["Agua", "c"], ["Tipo de semilla", "c"], ["Suelo", "c"]], { i: "Independiente", d: "Dependiente", c: "Controladas" });

/* ---------- mapa mental ---------- */
const MAPA = [["#0277BD", "1.1 El agua", ["Molécula polar (δ− y δ+)", "Puentes de hidrógeno", "7 propiedades", "Transporta, reacciona, regula y da forma"]],
  ["#D84315", "1.2 Los minerales", ["Precipitadas, disueltas y asociadas", "Calcio, hierro, zinc, yodo, magnesio, potasio y sodio", "Falta de hierro: anemia", "Menú balanceado"]],
  ["#2E7D32", "1.3 Los gases", ["O₂ y CO₂", "Respiración celular y fotosíntesis", "La levadura respira o fermenta", "Todo se conecta: energía"]]];
$("#mapaC").innerHTML = MAPA.map((m, i) => `<div class="mapC nv" style="--c:${m[0]};left:${40 + i * 340}px"><button>${m[1]}</button>${m[2].map((h, k) => `<div style="--k:${k}">${h}</div>`).join("")}</div>`).join("");
$$("#mapaC .mapC button").forEach(b => b.addEventListener("click", e => { st(e); b.parentNode.classList.toggle("on"); SND.pop(); }));
HOOK["s-mapa"] = p => $$("#mapaC .mapC").forEach((c, i) => c.classList.toggle("on", i < p));

prepararClases();
iniciar();
