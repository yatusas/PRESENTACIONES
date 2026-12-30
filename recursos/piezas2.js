/* Dibujos y componentes de los temas de 11th desde el 5.2. Va después de piezas.js y antes de tema.js. Lo crea scripts/crear_piezas2.py. */
const AZU = "#1565C0", ROJ = "#C62828", GRI = "#546E7A";
const HO = { O: "#3E2A1C", A: "#6B4226", E: "#CDB48C", B: "#B0602C", C: "#A89A86", R: "#7C868C" };
const sem = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
/* capa con borde ondulado, piedras y perfil (pila de capas [alto, color]) */
const capa = (x, y, w, h, c, a = 5, at = "") => `<path d="M${x} ${y} q${w / 8} ${-a} ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0 V${y + h} H${x}Z" fill="${c}" ${at}/>`;
const piedras = (x, y, w, h, n, c = "#8D9499", r = 9, k = 1) => Array.from({ length: n }, (_, i) => { const a = r * (.5 + sem(i, k)), px = x + a + sem(i, k + 1) * (w - 2 * a), py = y + a + sem(i, k + 2) * (h - 2 * a); return `<path d="M${(px - a).toFixed(1)} ${py.toFixed(1)} l${(a * .6).toFixed(1)} ${(-a * .8).toFixed(1)} l${(a * .9).toFixed(1)} ${(a * .1).toFixed(1)} l${(a * .5).toFixed(1)} ${(a * .8).toFixed(1)} l${(-a * .8).toFixed(1)} ${(a * .6).toFixed(1)}Z" fill="${c}"/>`; }).join("");
const granos = (x, y, w, h, n, r, c, k = 1) => Array.from({ length: n }, (_, i) => `<circle cx="${(x + r + sem(i, k) * (w - 2 * r)).toFixed(1)}" cy="${(y + r + sem(i, k + 1) * (h - 2 * r)).toFixed(1)}" r="${(r * (.6 + .5 * sem(i, k + 2))).toFixed(1)}" fill="${c}"/>`).join("");
const perfil = (x, y, w, L) => { let v = y; const t = L.reduce((s, l) => s + l[0], 0); return L.map(([h, c]) => { const s = capa(x, v, w, y + t - v, c); v += h; return s; }).join(""); };
const pasto = (x, y, n, d, h, c = "#4C9A2A") => `<path d="${Array.from({ length: n }, (_, i) => `M${x + i * d} ${y} q${(i % 3 - 1) * 5} ${-h * .6} ${(i % 3 - 1) * 9} ${-h * (.75 + .25 * (i % 2))}`).join(" ")}" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const raiz = (x, y, s = 1, c = "#D7B98E") => rot(x, y, 0, s, `<path d="M0 0 V62 M0 14 q-20 10 -28 34 M0 20 q20 8 30 32 M0 40 q-14 8 -16 26 M0 44 q14 6 18 24" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`);
const planta = (x, y, s = 1, r = 1, c = "#4C9A2A") => rot(x, y, 0, s, `${r ? raiz(0, 0) : ""}<path d="M0 4 V-58" stroke="#33691E" stroke-width="6" stroke-linecap="round"/>${[[-14, 1], [-32, -1], [-48, 1]].map(([v, k]) => `<path d="M0 ${v} q${k * 14} -20 ${k * 36} -12 q${-k * 10} 20 ${-k * 36} 12Z" fill="${c}"/>`).join("")}<circle cy="-64" r="8" fill="#FFC107"/>`);
const arbol = (x, y, s = 1, r = 1) => rot(x, y, 0, s, `${r ? raiz(0, 0, 1.25, "#C49A6C") : ""}<path d="M-8 4 L-5 -52 H5 L8 4Z" fill="#6D4C41"/><circle cx="-24" cy="-66" r="25" fill="#43A047"/><circle cx="24" cy="-66" r="25" fill="#388E3C"/><circle cy="-90" r="29" fill="#4CAF50"/>`);
const sol = (x, y, s = 1) => rot(x, y, 0, s, `<circle r="26" fill="#FFC107"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -33 V-43" stroke="#FFB300" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join("")}`);
const nube = (x, y, s = 1, ll = 1, c = "#90A4AE") => rot(x, y, 0, s, `<path d="M-40 12 a18 18 0 0 1 4 -34 a24 24 0 0 1 44 -6 a19 19 0 0 1 26 22 a12 12 0 0 1 -4 18Z" fill="${c}"/>`) + (ll ? `<g class="cae">${[-26, -4, 18].map(d => `<path d="M${x + d * s} ${y + 20 * s} l-5 15" stroke="#1E88E5" stroke-width="5" stroke-linecap="round"/>`).join("")}</g>` : "");
const gota = (x, y, s = 1, c = "#29B6F6") => rot(x, y, 0, s, `<path d="M0 -16 C8 -4 11 1 11 6 A11 11 0 0 1 -11 6 C-11 1 -8 -4 0 -16Z" fill="${c}" stroke="#0277BD" stroke-width="2.5"/>`);
const lomb = (x, y, s = 1, r = 0) => rot(x, y, r, s, `<path d="M-28 0 q9 -16 18 0 t18 0 t18 0" fill="none" stroke="#E08E79" stroke-width="10" stroke-linecap="round"/><circle cx="25" cy="-1" r="2" fill="#4E342E"/>`);
const hoja = (x, y, r = 0, s = 1, c = "#C77A1E") => rot(x, y, r, s, `<path d="M-18 0 Q0 -16 18 0 Q0 16 -18 0Z" fill="${c}"/><path d="M-22 0 H12" stroke="#6D4C1B" stroke-width="2.5"/>`);
const bact = (x, y, s = 1, c = "#26A69A") => rot(x, y, 0, s, `<rect x="-16" y="-8" width="32" height="16" rx="8" fill="${c}" stroke="#00695C" stroke-width="2.5"/><path d="M16 0 q6 -7 11 0 t11 0" fill="none" stroke="#00695C" stroke-width="2.5"/>`);
const hongo = (x, y, s = 1) => rot(x, y, 0, s, `<path d="M-6 0 L-4 -22 H4 L6 0Z" fill="#FFF3E0" stroke="#A1887F" stroke-width="2"/><path d="M-24 -20 Q0 -52 24 -20Z" fill="#D84315"/><circle cx="-8" cy="-28" r="3.5" fill="#fff"/><circle cx="8" cy="-30" r="3.5" fill="#fff"/>`);
const bola = (x, y, t, c, r = 17, ct = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="3"/>${tx(x, y + r * .34, t, r * .95, ct)}`;
const via = (dx, dy, h, d = 0, t = 3) => `<g class="viaja" style="--dx:${dx}px;--dy:${dy}px;--d:${-d}s;--t:${t}s">${h}</g>`;
const cie = (w = 440, h = 350, c = "#E8F4FB") => `<rect width="${w}" height="${h}" fill="${c}"/>`;
const rotu = (x, y, t, c, s = 19) => { const w = t.length * s * .56 + 20; return `<rect x="${x - w / 2}" y="${y - s * .98}" width="${w}" height="${s * 1.45}" rx="${s * .7}" fill="#fff" stroke="${c}" stroke-width="3"/>${tx(x, y + s * .12, t, s, c)}`; };
const suelo = (y, h = 350, w = 440) => `${capa(0, y, w, h - y, HO.A)}${capa(0, y + (h - y) * .45, w, (h - y) * .55, HO.B)}${piedras(0, y + (h - y) * .7, w, (h - y) * .28, 14, "#8D6E63", 10)}`;
/* ---------- campo, animales y personas ---------- */
const vaca = (x, y, s = 1, c = "#fff") => rot(x, y, 0, s, `<path d="M-34 14 v26 M-20 14 v26 M22 14 v26 M34 14 v26" stroke="#5D4037" stroke-width="8" stroke-linecap="round"/><path d="M-42 -12 q-14 6 -12 26" fill="none" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/><rect x="-44" y="-20" width="86" height="40" rx="17" fill="${c}" stroke="#5D4037" stroke-width="3"/><path d="M-26 -19 q14 24 26 1Z M10 19 q8 -22 24 -2Z" fill="#6D4C41"/><path d="M38 -30 l-10 -9 M60 -30 l10 -9" stroke="#D7B98E" stroke-width="5" stroke-linecap="round"/><rect x="34" y="-34" width="30" height="34" rx="11" fill="${c}" stroke="#5D4037" stroke-width="3"/><rect x="33" y="-10" width="32" height="14" rx="7" fill="#F4B6A6"/><circle cx="43" cy="-20" r="2.6" fill="#222"/><circle cx="55" cy="-20" r="2.6" fill="#222"/>`);
const oveja = (x, y, s = 1, c = "#FAFAFA", h = "#4E342E") => rot(x, y, 0, s, `<path d="M-14 12 v16 M-4 12 v16 M8 12 v16 M17 12 v16" stroke="${h}" stroke-width="5" stroke-linecap="round"/><path d="M-24 10 a13 13 0 0 1 0 -20 a13 13 0 0 1 20 -10 a13 13 0 0 1 22 4 a12 12 0 0 1 4 22 q-24 12 -46 4Z" fill="${c}" stroke="#90A4AE" stroke-width="2.5"/><ellipse cx="28" cy="-8" rx="9" ry="12" fill="${h}"/><circle cx="30" cy="-11" r="2" fill="#fff"/>`);
const gallina = (x, y, s = 1) => rot(x, y, 0, s, `<path d="M-4 14 v12 M6 14 v12" stroke="#EF6C00" stroke-width="4"/><path d="M-24 -10 Q-22 16 2 16 Q22 14 20 -10 L20 -22 Q12 -30 6 -20 Q2 -8 -10 -8Z" fill="#fff" stroke="#A1887F" stroke-width="2.5"/><path d="M8 -25 q4 -8 8 -2 q6 -4 5 5Z" fill="#D32F2F"/><path d="M22 -18 l9 4 l-9 4Z" fill="#F9A825"/><circle cx="16" cy="-17" r="2" fill="#222"/>`);
const trigo = (x, y, s = 1, c = "#E0A526") => rot(x, y, 0, s, `<path d="M0 0 Q3 -30 0 -66" fill="none" stroke="#B98A1E" stroke-width="4"/>${[-34, -44, -54, -64].map(v => `<ellipse cx="-6" cy="${v}" rx="4.5" ry="9" fill="${c}" transform="rotate(-24 -6 ${v})"/><ellipse cx="6" cy="${v}" rx="4.5" ry="9" fill="${c}" transform="rotate(24 6 ${v})"/>`).join("")}<ellipse cy="-74" rx="4.5" ry="10" fill="${c}"/>`);
const trigal = (x, y, n, d, s = .6, c) => Array.from({ length: n }, (_, i) => trigo(x + i * d, y + (i % 2) * 5, s * (.9 + .2 * sem(i, 5)), c)).join("");
const tractor = (x, y, s = 1, c = "#D84315") => rot(x, y, 0, s, `<path d="M-30 -14 H34 V8 H-30Z" fill="${c}"/><path d="M-26 -44 H2 L8 -14 H-26Z" fill="#B3E5FC" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><path d="M24 -14 V-36" stroke="#455A64" stroke-width="5"/><circle cx="-18" cy="10" r="19" fill="#37474F"/><circle cx="-18" cy="10" r="8" fill="#FFC107"/><circle cx="28" cy="16" r="12" fill="#37474F"/><circle cx="28" cy="16" r="5" fill="#FFC107"/>`);
const camion = (x, y, s = 1, c = "#1565C0") => rot(x, y, 0, s, `<rect x="-50" y="-40" width="64" height="46" rx="5" fill="#ECEFF1" stroke="#546E7A" stroke-width="3"/><path d="M14 -26 H36 L48 -8 V6 H14Z" fill="${c}"/><path d="M22 -20 h11 l8 12 h-19Z" fill="#B3E5FC"/><circle cx="-32" cy="9" r="10" fill="#37474F"/><circle cx="32" cy="9" r="10" fill="#37474F"/>`);
const figu = (x, y, s = 1, c = "#546E7A") => rot(x, y, 0, s, `<circle cy="-30" r="10" fill="${c}"/><path d="M-13 14 V-8 Q-13 -17 0 -17 Q13 -17 13 -8 V14Z" fill="${c}"/>`);
const casa = (x, y, s = 1, c = "#FFE0B2", t = "#C62828") => rot(x, y, 0, s, `<rect x="-26" y="-34" width="52" height="34" fill="${c}" stroke="#8D6E63" stroke-width="2.5"/><path d="M-34 -32 L0 -60 L34 -32Z" fill="${t}"/><rect x="-7" y="-20" width="14" height="20" fill="#8D6E63"/>`);
const plato = (x, y, r, h = "") => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#90A4AE" stroke-width="4"/><circle r="${r * .72}" fill="#F5F7F8" stroke="#CFD8DC" stroke-width="2"/>${h}</g>`;
const fuego = (x, y, s = 1) => `<g class="late" style="transform-origin:${x}px ${y}px">${rot(x, y, 0, s, `<path d="M0 0 C-30 -4 -24 -34 -8 -46 C-8 -32 2 -34 2 -60 C22 -44 34 -8 0 0Z" fill="#F4511E"/><path d="M0 0 C-14 -4 -10 -18 0 -28 C10 -20 14 -4 0 0Z" fill="#FFC107"/>`)}</g>`;
const montaña = (x, y, w, h, c = "#78909C", n = 1) => `<path d="M${x} ${y} L${x + w * .5} ${y - h} L${x + w} ${y}Z" fill="${c}"/>${n ? `<path d="M${x + w * .5} ${y - h} L${x + w * .39} ${y - h * .78} L${x + w * .47} ${y - h * .72} L${x + w * .53} ${y - h * .8} L${x + w * .61} ${y - h * .78}Z" fill="#fff"/>` : ""}`;
const pino = (x, y, s = 1, c = "#2E6B3A") => rot(x, y, 0, s, `<rect x="-4" y="-12" width="8" height="14" fill="#6D4C41"/><path d="M0 -78 L18 -46 H-18Z M0 -58 L23 -26 H-23Z M0 -38 L28 -8 H-28Z" fill="${c}"/>`);
/* campo con surcos en perspectiva */
const surcos = (y, h = 350, w = 440, c = "#8A5A33", l = "#5B3A1E") => `<rect y="${y}" width="${w}" height="${h - y}" fill="${c}"/>${Array.from({ length: 11 }, (_, i) => { const k = i - 5; return `<path d="M${w / 2 + k * w * .05} ${y} L${w / 2 + k * w * .19} ${h}" stroke="${l}" stroke-width="4"/>`; }).join("")}`;
const tubo = (x, y, w, h, v, c, t = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#fff" stroke="#546E7A" stroke-width="4"/><rect x="${x + 5}" y="${y + 5 + (h - 10) * (1 - v)}" width="${w - 10}" height="${(h - 10) * v}" rx="${(w - 10) / 2}" fill="${c}"/>${t ? tx(x + w / 2, y + h + 22, t, 16, "#37474F") : ""}`;

/* ---------- comparador: pestañas y dos tarjetas ---------- */
function versus(id, T, caja, lados, items, ini){ $(T).innerHTML = items.map(x => `<div class="tile" style="--c:${x[2]}"><span class="e">${x[0]}</span>${x[1]}</div>`).join("");
  $(caja).innerHTML = lados.map(([t, c, h]) => `<div class="card vsL" style="--c:${c}"><h3>${t}</h3><svg viewBox="0 0 440 190" aria-hidden="true">${h}</svg><p></p></div>`).join("");
  crearPestanas($("#" + id), T + " .tile", i => $$(".vsL p", $(caja)).forEach((p, k) => { p.innerHTML = i < 0 ? ini[k] : `<b>${items[i][1]}</b>${items[i][3 + k]}`; p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; })); }

/* ---------- tarjetas que se voltean: items = [ícono, título, dorso, color] ---------- */
function volteo(id, caja, items){ const C = $(caja); C.classList.add("volB", "nv");
  C.innerHTML = items.map(([e, t, d, c]) => `<div class="vol" style="--c:${c}"><div class="volI"><div class="volF"><span>${e}</span><b>${t}</b><small>Toca para ver</small></div><div class="volD"><p>${d}</p></div></div></div>`).join("");
  $$(".vol", C).forEach(v => v.addEventListener("click", e => { st(e); v.classList.toggle("on"); SND.pop(); }));
  HOOK[id] = p => $$(".vol", C).forEach((v, i) => v.classList.toggle("on", i < p)); }

/* ---------- barras que se comparan: D = [nombre, valor, texto, color] · textos por paso ---------- */
function barras(id, T, B, D, textos, max){ $(B).innerHTML = D.map(d => `<div class="bar" style="--c:${d[3]}"><span>${d[0]}</span><i></i><span class="v"></span></div>`).join("");
  HOOK[id] = p => { $(T).innerHTML = `<span>${textos[Math.min(p, textos.length - 1)]}</span>`; $$(B + " .bar").forEach((b, i) => { $("i", b).style.width = p ? 100 * D[i][1] / max + "%" : "0"; $(".v", b).textContent = p ? D[i][2] : "?"; }); }; }

/* ---------- video de YouTube dentro de la presentación (necesita internet) ---------- */
function crearVideo(boton, id, titulo){ const u = "https://youtu.be/" + id; let caja = null;
  const cerrar = () => { if (caja) { caja.remove(); caja = null; } };   // quitar el iframe detiene el sonido
  const abrir = () => { cerrar(); caja = document.createElement("div"); caja.id = "ytCaja";
    caja.innerHTML = `<div class="ytM"></div><div class="ytB"><button class="btn ytF">↗ Abrir en YouTube</button><button class="btn lleno ytC">✕ Cerrar (Esc)</button></div>`; const m = $(".ytM", caja);
    if (location.protocol === "file:") m.innerHTML = `<div class="ytN"><span>🎬</span><b>Este archivo se abrió con doble clic y así YouTube no deja reproducir el video aquí.</b>Ábrelo en YouTube o usa la versión en línea de esta presentación.</div>`;
    else { const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; f.title = titulo; m.append(f); }
    caja.addEventListener("click", e => { st(e); if (e.target === caja) cerrar(); }); $(".ytC", caja).addEventListener("click", cerrar); $(".ytF", caja).addEventListener("click", () => { cerrar(); window.open(u, "_blank", "noopener"); });
    document.body.append(caja); };
  $(boton).addEventListener("click", e => { st(e); abrir(); });
  addEventListener("keydown", e => { if (!caja) return; e.stopImmediatePropagation(); if (e.key === "Escape") cerrar(); }, true); }

/* al llegar a una lámina con reloj, este toma los minutos de esa lámina (si no está corriendo) */
function relojPorLamina(){ let ult = ""; $$(".reloj").forEach(r => { const s = r.closest(".slide"), h = HOOK[s.id]; HOOK[s.id] = p => { if (h) h(p); if (ult !== s.id && !TM.h) fijar(+r.dataset.min * 60); ult = s.id; }; }); }
