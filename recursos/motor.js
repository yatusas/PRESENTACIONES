/* Motor común de las PRESENTACIONES (8th a 11th).
   Cada tema define antes:  const CONFIG = {...}   y después sus HOOK / RESET, y termina con  iniciar();
   Sirve sin internet y abriendo el archivo con doble clic. */

const STATIC = /[?&]static/.test(location.search);
const STATIC_P = +((location.search.match(/[?&]p=(\d+)/) || [])[1] ?? 99);
if (STATIC) document.documentElement.classList.add("static");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = { get: (k, d) => { try { const v = localStorage.getItem(CONFIG.clave + ":" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
             set: (k, v) => { try { localStorage.setItem(CONFIG.clave + ":" + k, JSON.stringify(v)); } catch (e) {} } };
const st = ev => ev.stopPropagation();
function azar(n){ const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function barajar(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = azar(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }



/* ---------- fondo, panel, cabecera y herramientas (se arman solos) ---------- */
const RUTA = document.currentScript.src.replace(/motor\.js.*$/, "");
const FONDOS = { inicio: "fondo_inicio.png", desarrollo: "fondo_desarrollo.jpg", evaluacion: "fondo_evaluacion.jpg", contenido: "fondo_contenido.jpg" };
$$(".slide").forEach(s => { const d = s.dataset; let h = "";
  if (d.fondo) h += `<img class="fondo" src="${RUTA}img/${FONDOS[d.fondo]}" alt="${s.classList.contains("sep") ? d.t : ""}">`;
  if (d.panel) { const [t, a] = d.panel.split(","); h += `<div class="panel" style="top:${t}px;height:${a}px"></div>`; }
  if (d.habil != null) h += `<img class="habil" src="${RUTA}img/habilidades.png" alt="Habilidades: investigación, pensamiento, autogestión, sociales y comunicación">`;
  if (d.cab) h += `<div class="cajaT" style="left:68px;top:26px;width:945px;height:62px"><span class="titulo" style="font-size:24px">${d.cab}</span></div>`;
  if (d.sub) h += `<div class="subt a">${d.nro ? `<span class="nro">${d.nro}</span>` : ""}<span class="tx">${d.sub}</span></div>`;
  s.insertAdjacentHTML("afterbegin", h); });
$("#stage").insertAdjacentHTML("beforeend", `
<canvas id="pizarra" width="1280" height="720"></canvas>
<div id="lapizBar"><span>✏️ Lápiz</span>
  ${[["#E53935", "Rojo"], ["#1E63D6", "Azul"], ["#1B9E4B", "Verde"], ["#FFC400", "Amarillo"], ["#111111", "Negro"]].map(([c, n], i) => `<button class="col${i ? "" : " sel"}" data-c="${c}" style="background:${c}" title="${n}"></button>`).join("")}
  <span class="sepv"></span><button class="btn sel" data-w="5">Fino</button><button class="btn" data-w="12">Grueso</button><button class="btn" id="lapizGoma">🧽 Borrador</button>
  <span class="sepv"></span><button class="btn reset" id="lapizBorrar">↺ Borrar todo</button><button class="btn" id="lapizSalir">✕ Salir</button></div>
<div id="herr"><button id="antBtn" title="Anterior (←)">‹</button><button id="sigBtn" title="Siguiente (→)">›</button><button id="indBtn" title="Índice (O)">☰</button><button id="pcBtn" title="Pantalla completa (F)">⛶</button>
  <button id="lapizBtn" title="Lápiz para dibujar (D)">✏️</button><button id="tmBtn" title="Temporizador (R)">⏱</button><button id="resetBtn" title="Reiniciar esta diapositiva">↺</button><button id="homeBtn" title="Volver al inicio">⌂</button></div>
<div id="tmMini" title="Abrir temporizador"></div>
<div id="tmPanel">
  <h3>⏱ Temporizador</h3>
  <div class="disp" id="tmDisp">5:00</div>
  <div class="fila"><label>min</label><input id="tmM" type="number" min="0" max="180" value="5" aria-label="minutos"><b style="font-size:26px;color:var(--granate)">:</b><input id="tmS" type="number" min="0" max="59" value="0" aria-label="segundos"><label>s</label><button class="btn lleno" id="tmFijar">Fijar tiempo</button></div>
  <div class="fila">${[1, 2, 3, 5, 10, 15].map(m => `<button class="btn" data-pre="${m * 60}">${m} min</button>`).join("")}</div>
  <div class="fila"><button class="btn lleno" id="tmGo">▶ Iniciar</button><button class="btn reset" id="tmReset">↺ Reiniciar</button><button class="btn" id="tmBig">⛶ Pantalla grande</button><button class="btn" id="tmCerrar">✕ Cerrar</button></div>
</div>
<div id="tmGrande"><div class="d" id="tmGD">5:00</div><div class="bar"><i id="tmGB"></i></div>
  <div style="margin-top:24px;display:flex;gap:10px"><button class="btn lleno" id="tmGGo">▶ Iniciar</button><button class="btn reset" id="tmGReset">↺ Reiniciar</button><button class="btn" id="tmGCerrar">✕ Cerrar</button></div></div>
<div id="contador"></div>`);
document.body.insertAdjacentHTML("beforeend", `<div id="notas"></div><div id="crono"></div><div id="indice"></div><div id="negro"></div>
<div id="ayuda">→ / Espacio siguiente · ← anterior · F pantalla completa · D lápiz · R temporizador · O índice · B negro${window.NOTAS ? " · N notas · T tiempo" : ""}</div>`);
/* reloj de lectura: <div class="reloj" data-min="10"></div> (usa el mismo temporizador) */
$$(".reloj").forEach(r => { r.innerHTML = `<div class="fila"><div class="relojT">5:00</div><div class="barra"><i class="relojB"></i></div></div>
  <div class="ops">${[...new Set([5, 10, 15, +r.dataset.min || 10])].map(m => `<button class="btn" data-lmin="${m}">${m} min</button>`).join("")}<button class="btn relojOtro">⚙ Otro tiempo…</button><button class="btn lleno relojGo">▶ Iniciar</button><button class="btn reset relojReset">↺ Reiniciar</button></div>`; });

/* ---------- sonidos suaves (Web Audio, sin archivos) ---------- */
let AC = null;
function tono(f, d = .18, tipo = "sine", vol = .12, t0 = 0){ try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(vol, AC.currentTime + t0); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + t0 + d); o.connect(g).connect(AC.destination); o.start(AC.currentTime + t0); o.stop(AC.currentTime + t0 + d + .05); } catch (e) {} }
const SND = { ok(){ tono(660,.12); tono(990,.18,"sine",.1,.1); }, mal(){ tono(220,.22,"square",.05); }, pop(){ tono(520,.08,"triangle",.08); }, wh(){ tono(300,.12,"sine",.03); }, campana(){ [0,.5,1].forEach(t => { tono(880,1.2,"sine",.15,t); tono(1320,.8,"sine",.05,t); }); } };

/* ---------- motor de diapositivas ---------- */
let slides = [], cur = 0, paso = 0;
const HOOK = {}, RESET = {};   // HOOK[id](paso): pinta el estado · RESET[id](): limpia lo interactivo
function escalar(){ const k = Math.min(innerWidth / 1280, innerHeight / 720); document.documentElement.style.setProperty("--k", k); }
function pasosDe(s){ return +(s.dataset.pasos || 0); }
function pintarPasos(){ const s = slides[cur], p = STATIC ? Math.min(pasosDe(s), STATIC_P) : paso;
  $$(".paso", s).forEach((e, i) => e.classList.toggle("ver", i < p));
  $$("[data-p]", s).forEach(e => e.classList.toggle("ver", p >= +e.dataset.p));
  if (HOOK[s.id]) HOOK[s.id](p); }
function go(i, desdeAtras){
  i = Math.max(0, Math.min(slides.length - 1, i));
  const mov = i !== cur; if (mov) registrarTiempo();
  const dir = i >= cur ? "in-next" : "in-prev";
  slides[cur].classList.remove("active", "in-next", "in-prev"); cur = i; const s = slides[cur];
  void s.offsetWidth; s.classList.add("active"); if (!STATIC && mov) s.classList.add(dir);
  paso = desdeAtras ? pasosDe(s) : 0; pintarPasos(); redibujar();
  $("#contador").textContent = (cur + 1) + " / " + slides.length;
  history.replaceState(null, "", location.pathname + location.search + "#" + (cur + 1));
  pintarNotas(); pintarIndice(); if (mov && !STATIC) SND.wh();
}
function next(){ const s = slides[cur]; if (paso < pasosDe(s)) { paso++; pintarPasos(); SND.pop(); return; } go(cur + 1); }
function prev(){ const s = slides[cur]; if (paso > 0 && pasosDe(s)) { paso--; pintarPasos(); return; } go(cur - 1, true); }
function reiniciarSlide(s){ paso = 0; if (RESET[s.id]) RESET[s.id](); $$(".consigna ul,.tablaCot,.grupos,.reloj", s).forEach(e => e.limpiar && e.limpiar()); delete PZ.trazos[cur]; redibujar(); pintarPasos(); SND.wh(); }

/* botones genéricos de cada diapositiva: ➜ siguiente, mostrar todo, ↺ reiniciar */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-mas],[data-todo],[data-reset]"); if (!b) return; st(e);
  const s = b.closest(".slide"); if (!s || s !== slides[cur]) return;
  if (b.hasAttribute("data-mas")) { if (paso < pasosDe(s)) { paso++; pintarPasos(); SND.pop(); } }
  else if (b.hasAttribute("data-todo")) { paso = pasosDe(s); pintarPasos(); SND.ok(); }
  else reiniciarSlide(s);
}, true);

/* ---------- notas, índice, tiempo de clase ---------- */
function pintarNotas(){ const s = slides[cur], n = (window.NOTAS || {})[s.id]; $("#notas").innerHTML = n ? `<h4>${s.dataset.t} · ${(+s.dataset.min).toLocaleString("es")} min</h4>${n}` : ""; }
function pintarIndice(){ $("#indice").innerHTML = slides.map((s, i) => `<div data-i="${i}" class="${i === cur ? "act" : ""}"><small>${i + 1} · ${(+s.dataset.min).toLocaleString("es")} min</small>${s.dataset.t}</div>`).join(""); }
$("#indice").addEventListener("click", e => { const d = e.target.closest("[data-i]"); if (d) { go(+d.dataset.i); $("#indice").classList.remove("on"); } st(e); });
let tSlide = Date.now(); const usados = {};
function registrarTiempo(){ usados[cur] = (usados[cur] || 0) + (Date.now() - tSlide) / 1000; tSlide = Date.now(); }
setInterval(() => { if (!$("#crono").classList.contains("on")) return; const s = slides[cur], real = (usados[cur] || 0) + (Date.now() - tSlide) / 1000, plan = +s.dataset.min * 60;
  const b = s.dataset.b || "", mism = slides.map((x, k) => k).filter(k => (slides[k].dataset.b || "") === b);
  const us = mism.reduce((a, k) => a + (usados[k] || 0), 0) + (Date.now() - tSlide) / 1000, pl = mism.reduce((a, k) => a + +slides[k].dataset.min, 0) * 60;
  $("#crono").innerHTML = `Diapositiva ${cur + 1} · <span class="${real > plan ? "mal" : "bien"}">${mmss(real)}</span> / ${mmss(plan)}<br>${b ? "Bloque " + b : "Inicio y cierre"}: ${mmss(us)} / ${mmss(pl)}`; }, 500);

/* ---------- teclado y clic ---------- */
addEventListener("keydown", e => {
  const t = e.target; if (t && t.matches && t.matches("input,textarea,[contenteditable]")) { if (e.key === "Escape") t.blur(); if (e.key === "Enter" && t.id && t.id.startsWith("tm")) $("#tmFijar").click(); return; }
  const k = e.key;
  if (k === "ArrowRight" || k === "PageDown" || k === " ") { e.preventDefault(); next(); }
  else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); prev(); }
  else if (k === "f" || k === "F") { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  else if (k === "n" || k === "N") $("#notas").classList.toggle("on");
  else if (k === "t" || k === "T") $("#crono").classList.toggle("on");
  else if (k === "o" || k === "O") $("#indice").classList.toggle("on");
  else if (k === "r" || k === "R") $("#tmPanel").classList.toggle("on");
  else if (k === "d" || k === "D") modoLapiz(!PZ.on);
  else if (k === "b" || k === "B" || k === ".") $("#negro").classList.toggle("on");
  else if (k === "Escape") { ["#indice", "#negro", "#tmPanel", "#tmGrande"].forEach(x => $(x).classList.remove("on")); modoLapiz(false); }
  else if (k === "Home") go(0); else if (k === "End") go(slides.length - 1);
});
$("#stage").addEventListener("click", e => {
  if (e.target.closest("button,a,input,select,td.c,.consigna li,.flip,.tile,.chip,.zona,.nv,.grupos,#tmPanel,#tmGrande,#tmMini,#herr,#pizarra,#lapizBar")) return;
  next();
});
$("#negro").addEventListener("click", () => $("#negro").classList.remove("on"));
$("#homeBtn").addEventListener("click", e => { st(e); go(0); });
$("#resetBtn").addEventListener("click", e => { st(e); reiniciarSlide(slides[cur]); });

/* ================= LÁPIZ: dibujar sobre la diapositiva ================= */
/* Cada diapositiva guarda sus propios trazos (mientras la página esté abierta). */
const PZ = { on: false, color: "#E53935", ancho: 5, goma: false, trazos: {}, actual: null };
const cv = $("#pizarra"), cx = cv.getContext("2d");
function punto(e){ const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 1280 / r.width, (e.clientY - r.top) * 720 / r.height]; }
function estilo(t){ cx.globalCompositeOperation = t.goma ? "destination-out" : "source-over"; cx.strokeStyle = t.c; cx.lineWidth = t.w; cx.lineCap = "round"; cx.lineJoin = "round"; }
function trazo(t){ cx.save(); estilo(t); cx.beginPath(); t.p.forEach(([x, y], i) => i ? cx.lineTo(x, y) : cx.moveTo(x, y)); if (t.p.length === 1) cx.lineTo(t.p[0][0] + .1, t.p[0][1]); cx.stroke(); cx.restore(); }
function redibujar(){ cx.clearRect(0, 0, 1280, 720); (PZ.trazos[cur] || []).forEach(trazo); }
cv.addEventListener("pointerdown", e => { if (!PZ.on) return; e.preventDefault(); st(e); cv.setPointerCapture(e.pointerId);
  PZ.actual = { c: PZ.color, w: PZ.goma ? 30 : PZ.ancho, goma: PZ.goma, p: [punto(e)] }; (PZ.trazos[cur] = PZ.trazos[cur] || []).push(PZ.actual); trazo(PZ.actual); });
cv.addEventListener("pointermove", e => { const t = PZ.actual; if (!t) return; const a = t.p[t.p.length - 1], b = punto(e); t.p.push(b);
  cx.save(); estilo(t); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); cx.restore(); });
["pointerup", "pointercancel", "pointerleave"].forEach(ev => cv.addEventListener(ev, () => { PZ.actual = null; }));
cv.addEventListener("click", st);
function modoLapiz(on){ PZ.on = on; cv.classList.toggle("on", on); $("#lapizBar").classList.toggle("on", on); $("#lapizBtn").classList.toggle("act", on); }
$("#lapizBtn").addEventListener("click", e => { st(e); modoLapiz(!PZ.on); SND.pop(); });
$("#lapizSalir").addEventListener("click", e => { st(e); modoLapiz(false); });
$("#lapizBorrar").addEventListener("click", e => { st(e); delete PZ.trazos[cur]; redibujar(); SND.wh(); });
$$("#lapizBar .col").forEach(b => b.addEventListener("click", e => { st(e); PZ.color = b.dataset.c; PZ.goma = false;
  $$("#lapizBar .col").forEach(x => x.classList.toggle("sel", x === b)); $("#lapizGoma").classList.remove("sel"); }));
$$("#lapizBar [data-w]").forEach(b => b.addEventListener("click", e => { st(e); PZ.ancho = +b.dataset.w; PZ.goma = false;
  $$("#lapizBar [data-w]").forEach(x => x.classList.toggle("sel", x === b)); $("#lapizGoma").classList.remove("sel"); }));
$("#lapizGoma").addEventListener("click", e => { st(e); PZ.goma = !PZ.goma; e.currentTarget.classList.toggle("sel", PZ.goma); });
$("#lapizBar").addEventListener("click", st);

/* ================= TEMPORIZADOR (cualquier tiempo) ================= */
const TM = { total: 300, resta: 300, h: null };
function pintarTimer(){ const t = mmss(TM.resta), frac = TM.total ? TM.resta / TM.total : 0, fin = TM.resta <= 0;
  $("#tmDisp").textContent = t; $("#tmGD").textContent = t; $$(".relojT").forEach(e => e.textContent = t);
  [$("#tmGB"), ...$$(".relojB")].forEach(e => e.style.width = (100 * (1 - frac)) + "%");
  const lbl = TM.h ? "⏸ Pausa" : (TM.resta < TM.total && TM.resta > 0 ? "▶ Seguir" : "▶ Iniciar");
  [$("#tmGo"), $("#tmGGo"), ...$$(".relojGo")].forEach(e => e.textContent = lbl);
  $("#tmMini").textContent = "⏱ " + t; $("#tmMini").classList.toggle("on", !!TM.h || fin || TM.resta < TM.total);
  $("#tmMini").classList.toggle("fin", fin); $("#tmGrande").classList.toggle("fin", fin); }
function fijar(seg){ clearInterval(TM.h); TM.h = null; TM.total = TM.resta = Math.max(1, Math.round(seg)); $("#tmM").value = Math.floor(TM.total / 60); $("#tmS").value = TM.total % 60; pintarTimer(); }
function alternar(){ if (TM.h) { clearInterval(TM.h); TM.h = null; }
  else { if (TM.resta <= 0) TM.resta = TM.total; const fin = Date.now() + TM.resta * 1000;   // con la hora real: no se atrasa si la pestaña queda en segundo plano
    TM.h = setInterval(() => { const r = Math.max(0, Math.round((fin - Date.now()) / 1000)); if (r === TM.resta) return; TM.resta = r; if (r <= 0) { clearInterval(TM.h); TM.h = null; SND.campana(); } pintarTimer(); }, 250); }
  pintarTimer(); }
function reiniciarTimer(){ clearInterval(TM.h); TM.h = null; TM.resta = TM.total; pintarTimer(); }
$("#tmBtn").addEventListener("click", e => { st(e); $("#tmPanel").classList.toggle("on"); });
$("#tmMini").addEventListener("click", e => { st(e); $("#tmPanel").classList.add("on"); });
$("#tmFijar").addEventListener("click", e => { st(e); const m = Math.min(180, Math.max(0, +$("#tmM").value || 0)), s = Math.min(59, Math.max(0, +$("#tmS").value || 0)); fijar(m * 60 + s); SND.pop(); });
$$("#tmPanel [data-pre]").forEach(b => b.addEventListener("click", e => { st(e); fijar(+b.dataset.pre); SND.pop(); }));
$("#tmGo").addEventListener("click", e => { st(e); alternar(); });
$("#tmReset").addEventListener("click", e => { st(e); reiniciarTimer(); });
$("#tmBig").addEventListener("click", e => { st(e); $("#tmGrande").classList.add("on"); $("#tmPanel").classList.remove("on"); });
$("#tmCerrar").addEventListener("click", e => { st(e); $("#tmPanel").classList.remove("on"); });
$("#tmGGo").addEventListener("click", e => { st(e); alternar(); });
$("#tmGReset").addEventListener("click", e => { st(e); reiniciarTimer(); });
$("#tmGCerrar").addEventListener("click", e => { st(e); $("#tmGrande").classList.remove("on"); });




/* minuto de lectura */
$$(".reloj").forEach(r => { const m = +r.dataset.min || 10;
  $$("[data-lmin]", r).forEach(b => b.addEventListener("click", e => { st(e); fijar(+b.dataset.lmin * 60); SND.pop(); }));
  $(".relojOtro", r).addEventListener("click", e => { st(e); $("#tmPanel").classList.add("on"); $("#tmM").focus(); $("#tmM").select(); });
  $(".relojGo", r).addEventListener("click", e => { st(e); alternar(); });
  $(".relojReset", r).addEventListener("click", e => { st(e); reiniciarTimer(); });
  r.limpiar = () => fijar(m * 60); });

/* botones de navegación en pantalla (para laptop, tableta o celular) */
$("#antBtn").addEventListener("click", e => { st(e); prev(); });
$("#sigBtn").addEventListener("click", e => { st(e); next(); });
$("#indBtn").addEventListener("click", e => { st(e); $("#indice").classList.toggle("on"); });
$("#pcBtn").addEventListener("click", e => { st(e); document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); });
function irA(id){ const i = slides.findIndex(s => s.id === id); if (i >= 0) go(i); }

/* ---------- textos de CONFIG ---------- */
$$("[data-cfg]").forEach(e => { const v = CONFIG[e.dataset.cfg]; if (v != null) e.innerHTML = v; });
function listaNombres(){ return CONFIG.estudiantes.length ? CONFIG.estudiantes.slice() : Array.from({ length: CONFIG.total_estudiantes }, (_, i) => "N.° " + (i + 1)); }

/* ---------- formar grupos: <button class="btn formarG">  +  <div class="grupos"></div> ---------- */
$$(".formarG").forEach(b => { const s = b.closest(".slide"), g = $(".grupos", s);
  b.addEventListener("click", e => { st(e); const n = Math.max(1, CONFIG.numero_grupos), eq = Array.from({ length: n }, () => []);
    barajar(listaNombres()).forEach((x, i) => eq[i % n].push(x));
    g.innerHTML = eq.map((m, i) => `<div><b>Grupo ${i + 1}</b>${m.join(", ")}</div>`).join(""); g.classList.add("on"); SND.ok(); });
  if (g.matches(".sobre")) g.addEventListener("click", e => { st(e); g.classList.remove("on"); SND.pop(); });   // tapan el reloj: se tocan para quitarlos
  g.limpiar = () => { g.classList.remove("on"); g.innerHTML = ""; }; });

/* ---------- quiz de una respuesta: crearQuiz(caja, [[enunciado, claveCorrecta, explicación]], {clave: etiqueta}) ---------- */
function crearQuiz(caja, items, ops, titulo){
  caja.classList.add("quiz", "nv");
  caja.innerHTML = `<div class="qTop"><span class="qN"></span><span class="qP"></span></div><div class="qTit">${titulo}</div><div class="qE"></div><div class="qOps">${Object.entries(ops).map(([k, v]) => `<button data-k="${k}">${v}</button>`).join("")}</div><div class="qR"></div>
    <div class="qBar"><button class="btn lleno qSig">Siguiente ➜</button><button class="btn reset qRes">↺ Reiniciar</button></div>`;
  let ord, i, ok, hechas, resp;
  const pinta = () => { const [e] = items[ord[i]]; $(".qE", caja).textContent = e; $(".qR", caja).innerHTML = ""; resp = false; $$(".qOps button", caja).forEach(b => { b.className = ""; b.disabled = false; }); marca(); };
  const marca = () => { $(".qN", caja).textContent = `${i + 1} de ${items.length}`; $(".qP", caja).textContent = `✔ ${ok} de ${hechas}`; };
  const cero = () => { ord = barajar(items.map((_, k) => k)); i = ok = hechas = 0; pinta(); };
  $$(".qOps button", caja).forEach(b => b.addEventListener("click", ev => { st(ev); if (resp) return; resp = true; hechas++; const [, k, ex] = items[ord[i]], bien = b.dataset.k === k; if (bien) ok++;
    $$(".qOps button", caja).forEach(x => { x.disabled = true; if (x.dataset.k === k) x.className = "bien"; else if (x === b) x.className = "mal"; });
    $(".qR", caja).innerHTML = (bien ? "✔ ¡Correcto! " : "✘ Casi. ") + ex; $(".qR", caja).style.color = bien ? "#2e7d32" : "#c62828"; marca(); bien ? SND.ok() : SND.mal();
    if (hechas === items.length) $(".qR", caja).innerHTML += ` <b>Resultado: ${ok} de ${items.length} 🎉</b>`; }));
  $(".qSig", caja).addEventListener("click", e => { st(e); if (i + 1 >= items.length) cero(); else { i++; pinta(); } SND.pop(); });
  $(".qRes", caja).addEventListener("click", e => { st(e); cero(); SND.wh(); });
  cero(); return cero;
}

/* ---------- clasificar fichas (tocar o arrastrar): crearClasifica(caja, [[texto, zona]], {zona: título}) ---------- */
function crearClasifica(caja, items, zonas){
  caja.classList.add("clasi", "nv");
  caja.innerHTML = `<div class="cTop"><span class="pista">Toca una ficha y luego su zona (o arrástrala).</span> <b class="cM"></b></div><div class="bandeja"></div>
    <div class="zonas" style="grid-template-columns:repeat(${Object.keys(zonas).length},1fr)">${Object.entries(zonas).map(([k, v]) => `<div class="zona" data-z="${k}" data-t="${v}"></div>`).join("")}</div>
    <div class="qBar"><button class="btn cSol">👁 Ver solución</button><button class="btn reset cRes">↺ Reiniciar</button></div>`;
  const ban = $(".bandeja", caja); let sel = null;
  const marca = () => { const ok = $$(".chip.ok", caja).length, mal = $$(".chip.mal", caja).length; $(".cM", caja).textContent = `✔ ${ok}  ✘ ${mal}  de ${items.length}` + (ok === items.length ? " · ¡Completo! 🎉" : ""); };
  const cero = () => { ban.innerHTML = ""; $$(".zona", caja).forEach(z => z.innerHTML = ""); sel = null;
    barajar(items).forEach(([t, z]) => { const c = document.createElement("span"); c.className = "chip"; c.innerHTML = t; c.dataset.z = z; c.draggable = true;
      c.addEventListener("click", e => { if (c.classList.contains("ok")) return; st(e); $$(".chip.sel", caja).forEach(x => x.classList.remove("sel")); sel = c; c.classList.remove("mal"); c.classList.add("sel"); });
      c.addEventListener("dragstart", e => { sel = c; c.classList.remove("mal"); e.dataTransfer.setData("text", t); }); ban.appendChild(c); }); marca(); };
  const soltar = z => { if (!sel) return; const ok = sel.dataset.z === z.dataset.z; sel.classList.remove("sel"); sel.classList.add(ok ? "ok" : "mal"); sel.draggable = !ok; z.appendChild(sel); sel = null; ok ? SND.ok() : SND.mal(); marca(); };
  $$(".zona", caja).forEach(z => { z.addEventListener("click", e => { st(e); soltar(z); }); z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("sobre"); });
    z.addEventListener("dragleave", () => z.classList.remove("sobre")); z.addEventListener("drop", e => { e.preventDefault(); z.classList.remove("sobre"); soltar(z); }); });
  $(".cSol", caja).addEventListener("click", e => { st(e); $$(".chip", caja).forEach(c => { c.className = "chip ok"; c.draggable = false; $(`.zona[data-z="${c.dataset.z}"]`, caja).appendChild(c); }); sel = null; marca(); SND.pop(); });
  $(".cRes", caja).addEventListener("click", e => { st(e); cero(); SND.wh(); });
  cero(); return cero;
}

/* ---------- pestañas ligadas a los pasos: p = 1…n muestra el elemento p ---------- */
function crearPestanas(sec, tiles, pintar){ const el = $$(tiles, sec);
  el.forEach((t, i) => t.addEventListener("click", e => { st(e); paso = i + 1; pintarPasos(); SND.pop(); }));
  HOOK[sec.id] = p => { el.forEach((t, i) => t.classList.toggle("on", i === p - 1)); pintar(p - 1); }; }

function prepararComponentes(){
/* ---------- consignas que se marcan ---------- */
$$(".consigna ul").forEach(ul => { const k = "cons:" + ul.id, s0 = LS.get(k, []);
  $$("li", ul).forEach((li, i) => { if (s0[i]) li.classList.add("hecho"); li.addEventListener("click", e => { st(e); li.classList.toggle("hecho"); SND.pop(); LS.set(k, $$("li", ul).map(x => x.classList.contains("hecho"))); }); });
  ul.limpiar = () => { $$("li", ul).forEach(li => li.classList.remove("hecho")); LS.set(k, []); }; });


/* ---------- listas de cotejo ---------- */
$$(".tablaCot").forEach(t => { const k = "cot:" + t.dataset.cot, s0 = LS.get(k, {});
  const filas = $$("tr", t).slice(1);
  const pintar = () => filas.forEach((tr, i) => { const [si, no] = $$("td.c", tr); si.textContent = s0[i] === "si" ? "✔" : ""; no.textContent = s0[i] === "no" ? "✘" : ""; si.className = "c" + (s0[i] === "si" ? " si" : ""); no.className = "c" + (s0[i] === "no" ? " no" : ""); });
  filas.forEach((tr, i) => { const [si, no] = $$("td.c", tr);
    si.addEventListener("click", e => { st(e); s0[i] = s0[i] === "si" ? null : "si"; LS.set(k, s0); pintar(); SND.pop(); });
    no.addEventListener("click", e => { st(e); s0[i] = s0[i] === "no" ? null : "no"; LS.set(k, s0); pintar(); SND.pop(); }); });
  pintar(); t.limpiar = () => { for (const x in s0) delete s0[x]; LS.set(k, s0); pintar(); }; });

}
/* ================= MISIÓN METACOGNICIÓN ================= */
/* Las preguntas vienen de CONFIG.metacognicion (las de la separata); el inicio de frase ayuda a empezar a hablar. */
const MQ = CONFIG.metacognicion, NQ = MQ.length, AQ = 360 / NQ;
const MEMO = [["😵", "Perdido", "#FF6B6B"], ["🤔", "Con dudas", "#FFB347"], ["🙂", "Bien", "#FACC15"], ["😎", "Seguro", "#34D399"], ["🚀", "¡Lo explico!", "#9C7BFF"]];
const MCOL = ["#FF6B6B", "#9C7BFF", "#0EA5C6", "#F59E0B", "#10B981", "#EC4899"];

function crearMision(sec){
  const box = $(".mision", sec), r = box.dataset.r, temas = CONFIG.ticket[r], kLS = "salida" + r;
  const segs = MQ.map((q, i) => { const R = 99, a0 = i * AQ * Math.PI / 180, a1 = (i + 1) * AQ * Math.PI / 180;
    const p0 = [R * Math.sin(a0), -R * Math.cos(a0)].map(v => v.toFixed(2)), p1 = [R * Math.sin(a1), -R * Math.cos(a1)].map(v => v.toFixed(2));
    return `<path d="M0 0 L${p0} A${R} ${R} 0 0 1 ${p1} Z" fill="${q[3]}" stroke="#fff" stroke-width="2"/>
      <g transform="rotate(${i * AQ + AQ / 2})"><text class="wE" y="-76">${q[0]}</text><text class="wT" y="-56">${q[4]}</text></g>`; }).join("");
  box.innerHTML = `
  <div class="mTabs"><button class="mTab">1 · 🌡️ Termómetro</button><button class="mTab">2 · 🎡 Ruleta de preguntas</button><button class="mTab">3 · 🎯 Ticket de salida</button></div>
  <div class="mEt">
    <svg class="termo" viewBox="0 0 110 330" aria-hidden="true">
      <rect x="35" y="6" width="40" height="262" rx="20" fill="#f1eaee" stroke="#d9c9d2" stroke-width="4"/>
      <circle cx="55" cy="285" r="38" fill="#f1eaee" stroke="#d9c9d2" stroke-width="4"/>
      <rect class="liq" x="43" y="262" width="24" height="30" rx="12" fill="#FFB347"/>
      <circle class="liqB" cx="55" cy="285" r="30" fill="#FFB347"/>
      ${[1, 2, 3, 4, 5].map(k => `<line x1="78" x2="92" y1="${262 - k * 46}" y2="${262 - k * 46}" stroke="#c9b6c1" stroke-width="3"/><text x="96" y="${266 - k * 46}" font-size="13" font-weight="800" fill="#9a7d8c" font-family="Nunito">${k}</text>`).join("")}
    </svg>
    <div class="mProm"></div>
    <h3 class="mH" style="left:210px;top:0">🌡️ ¿Qué tan seguro te sientes con lo que aprendimos?</h3>
    <div class="mBars">${MEMO.map(m => `<div class="col"><span class="v">0</span><i class="bar" style="background:linear-gradient(${m[2]},color-mix(in srgb,${m[2]} 70%,#000))"></i></div>`).join("")}</div>
    <div class="mEmo">${MEMO.map((m, i) => `<button data-e="${i}"><span>${m[0]}</span>${m[1]}</button>`).join("")}</div>
    <div style="position:absolute;left:210px;top:384px"><button class="btn reset mResT">↺ Borrar votos</button></div>
  </div>
  <div class="mEt">
    <div class="rWrap">
      <svg class="rPunta" viewBox="0 0 40 50" aria-hidden="true"><path d="M4 4 H36 L20 46 Z" fill="var(--granate)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>
      <div class="rueda"><svg viewBox="-100 -100 200 200">${segs}</svg></div>
      <button class="rGirar">GIRAR</button>
    </div>
    <div class="rCard">
      <div class="lbl">Pregunta</div><div class="rPreg">Gira la ruleta 🎡</div>
      <div class="rFrase">💡 Aquí aparecerá un inicio de frase para responder.</div>
      <div class="rQuien"><div class="rAv">🎤</div><div class="rNom"><small>Responde</small><b>¿…?</b></div>
        <div class="rReloj"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" stroke="#ece6e9"/><circle class="arc" cx="36" cy="36" r="30" stroke-dasharray="188.5" stroke-dashoffset="0"/></svg><span>30</span></div></div>
      <div class="rBtns"><button class="btn rT">▶ 30 s</button><button class="btn rOtro">🔀 Otro estudiante</button><button class="btn reset rRes">↺ Reiniciar ruleta</button></div>
      <div class="rChips">${MQ.map(q => `<span style="--q:${q[3]}">${q[0]} ${q[4]}</span>`).join("")}</div>
    </div>
  </div>
  <div class="mEt">
    <h3 class="mH" style="left:40px;top:0">🎯 Antes de salir: ¿qué tema te gustaría reforzar?</h3>
    <div class="sTemas">${temas.map((t, i) => `<button style="--c:${MCOL[i]}">${t}</button>`).join("")}</div>
    <div class="sRes">${temas.map((t, i) => `<div class="sFila" style="--c:${MCOL[i]}"><i><b></b></i><em>0</em></div>`).join("")}</div>
    <div class="sNota">Un toque por cada mano alzada · queda guardado en esta computadora <button class="btn reset sResB">↺ Borrar ticket</button></div>
  </div>
  <div class="mAbajo"><button class="btn" data-mas>➜ Siguiente etapa</button><button class="btn reset" data-reset>↺ Reiniciar todo</button></div>`;

  const S = { termo: [0, 0, 0, 0, 0], rot: 0, gir: false, tok: 0, hechas: new Set(), cola: [], q: -1, t: null, sal: LS.get(kLS, temas.map(() => 0)) };
  if (S.sal.length !== temas.length) S.sal = temas.map(() => 0);
  const rueda = $(".rueda", box), card = $(".rCard", box);

  /* 1 · termómetro */
  function pintarTermo(){ const tot = S.termo.reduce((a, b) => a + b, 0), mx = Math.max(1, ...S.termo);
    $$(".mBars .col", box).forEach((c, i) => { $(".bar", c).style.height = (S.termo[i] / mx * 100) + "%"; $(".v", c).textContent = S.termo[i]; });
    const avg = tot ? S.termo.reduce((a, v, i) => a + v * (i + 1), 0) / tot : 0, y = 262 - avg * 46;
    const col = !tot ? "#d9c9d2" : avg < 2.5 ? "#FF6B6B" : avg < 3.5 ? "#FFB347" : "#34D399";
    const liq = $(".termo .liq", box); liq.setAttribute("y", y); liq.setAttribute("height", 292 - y); liq.style.fill = col; $(".termo .liqB", box).style.fill = col;
    $(".mProm", box).innerHTML = tot ? `Promedio<br><b>${avg.toFixed(1).replace(".", ",")}</b> / 5<br>${tot} voto${tot > 1 ? "s" : ""}` : "Toca un emoji<br>por cada mano alzada"; }
  $$(".mEmo button", box).forEach(b => b.addEventListener("click", e => { st(e); S.termo[+b.dataset.e]++; pintarTermo(); SND.pop(); }));
  const resetTermo = () => { S.termo = [0, 0, 0, 0, 0]; pintarTermo(); };
  $(".mResT", box).addEventListener("click", e => { st(e); resetTermo(); SND.wh(); });

  /* 2 · ruleta */
  function pararT(){ clearInterval(S.t); S.t = null; }
  function pintarT(s){ $(".rReloj span", box).textContent = Math.ceil(s); $(".rReloj .arc", box).style.strokeDashoffset = (188.5 * (1 - s / 30)).toFixed(1); $(".rReloj", box).classList.toggle("fin", s <= 0); }
  function iniciarT(){ pararT(); const fin = Date.now() + 30000; pintarT(30);
    S.t = setInterval(() => { const s = Math.max(0, (fin - Date.now()) / 1000); pintarT(s); if (s <= 0) { pararT(); SND.mal(); } }, 200); }
  function elegir(){ if (!S.cola.length) S.cola = barajar(listaNombres()); const n = $(".rNom", box);
    n.classList.remove("pop"); void n.offsetWidth; $("b", n).textContent = S.cola.pop(); n.classList.add("pop"); }
  function mostrarPreg(){ const q = MQ[S.q]; card.style.setProperty("--q", q[3]);
    $(".rPreg", box).textContent = q[0] + " " + q[1]; $(".rFrase", box).textContent = "💡 Empieza así: «" + q[2] + "»"; $(".rAv", box).textContent = q[0];
    $$(".rChips span", box).forEach((c, i) => c.classList.toggle("ok", S.hechas.has(i))); }
  function girar(){ if (S.gir) return; S.gir = true; pararT(); pintarT(30); $(".rGirar", box).disabled = true;
    let libres = MQ.map((_, i) => i).filter(i => !S.hechas.has(i)); if (!libres.length) { S.hechas.clear(); libres = MQ.map((_, i) => i); }
    const i = libres[azar(libres.length)], meta = ((-(i * AQ + AQ / 2) + azar(41) - 20) % 360 + 360) % 360, ahora = ((S.rot % 360) + 360) % 360;
    S.rot += 360 * 5 + ((meta - ahora + 360) % 360); rueda.style.transform = `rotate(${S.rot}deg)`;
    const tok = ++S.tok; let n = 0; (function tic(){ if (tok !== S.tok || n++ > 17) return; tono(700 - n * 18, .05, "triangle", .06); setTimeout(tic, 45 + n * n * 1.5); })();
    setTimeout(() => { if (tok !== S.tok) return; S.gir = false; $(".rGirar", box).disabled = false; S.hechas.add(i); S.q = i; mostrarPreg(); elegir(); SND.ok(); }, 4300); }
  $(".rGirar", box).addEventListener("click", e => { st(e); girar(); });
  $(".rT", box).addEventListener("click", e => { st(e); iniciarT(); SND.pop(); });
  $(".rOtro", box).addEventListener("click", e => { st(e); elegir(); pararT(); pintarT(30); SND.pop(); });
  const resetRuleta = () => { S.tok++; S.gir = false; pararT(); pintarT(30); S.hechas.clear(); S.cola = []; S.q = -1;
    rueda.style.transition = "none"; S.rot = 0; rueda.style.transform = "rotate(0deg)"; void rueda.offsetWidth; rueda.style.transition = "";
    $(".rGirar", box).disabled = false; card.style.removeProperty("--q"); $(".rPreg", box).textContent = "Gira la ruleta 🎡";
    $(".rFrase", box).textContent = "💡 Aquí aparecerá un inicio de frase para responder."; $(".rAv", box).textContent = "🎤"; $(".rNom b", box).textContent = "¿…?";
    $$(".rChips span", box).forEach(c => c.classList.remove("ok")); };
  $(".rRes", box).addEventListener("click", e => { st(e); resetRuleta(); SND.wh(); });

  /* 3 · ticket de salida */
  function pintarSal(){ const mx = Math.max(...S.sal), tot = S.sal.reduce((a, b) => a + b, 0);
    $$(".sFila", box).forEach((f, i) => { $("b", f).style.width = (mx ? S.sal[i] / mx * 100 : 0) + "%"; $("em", f).textContent = S.sal[i]; f.classList.toggle("top", tot > 0 && S.sal[i] === mx); }); }
  $$(".sTemas button", box).forEach((b, i) => b.addEventListener("click", e => { st(e); S.sal[i]++; LS.set(kLS, S.sal); pintarSal(); SND.pop(); }));
  const resetSal = () => { S.sal = temas.map(() => 0); LS.set(kLS, S.sal); pintarSal(); };
  $(".sResB", box).addEventListener("click", e => { st(e); resetSal(); SND.wh(); });

  /* etapas = pasos de la diapositiva (→ avanza; las pestañas también) */
  $$(".mTab", box).forEach((b, i) => b.addEventListener("click", e => { st(e); paso = i; pintarPasos(); SND.pop(); }));
  HOOK[sec.id] = p => { $$(".mEt", box).forEach((e, i) => e.classList.toggle("on", i === p)); $$(".mTab", box).forEach((e, i) => { e.classList.toggle("on", i === p); e.classList.toggle("ok", i < p); }); };
  RESET[sec.id] = () => { resetTermo(); resetRuleta(); resetSal(); };
  pintarTermo(); pintarSal();
}


/* ---------- arranque ---------- */
function iniciar(){
  prepararComponentes(); $$(".mision").forEach(b => crearMision(b.closest(".slide")));
  if (STATIC) $$(".a").forEach(e => e.classList.remove("a"));
  slides = $$(".slide"); escalar(); addEventListener("resize", escalar); fijar(($(".reloj") ? +$(".reloj").dataset.min : 5) * 60);
  const h = parseInt(location.hash.slice(1)); cur = 0; go(isNaN(h) ? 0 : h - 1);
  addEventListener("hashchange", () => { const n = parseInt(location.hash.slice(1)); if (!isNaN(n) && n - 1 !== cur) go(n - 1); });
  setTimeout(() => $("#ayuda").style.opacity = 0, 7000);
}
