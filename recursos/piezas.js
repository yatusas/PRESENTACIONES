/* Piezas de dibujo y componentes que comparten los temas (desde 9th · Tema 1). Va después de motor.js y antes de tema.js. */
const tx = (x, y, t, s = 16, c = "#444", a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}">${t}</text>`;
const rot = (x, y, r, s, h) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${h}</g>`;
const puntos = (l, r, c = "#6D4C41") => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
const onda = (x, y, n, d, a, c, w) => `<path d="M${x} ${y}${Array.from({ length: n }, (_, i) => ` q${d / 2} ${i % 2 ? a : -a} ${d} 0`).join("")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const flecha = (x, y, r, c) => `<path d="M0 -9 L16 0 L0 9Z" transform="translate(${x} ${y}) rotate(${r})" fill="${c}"/>`;
const flujo = (d, c, x, y, r, w = 6) => `<path class="flujo" d="${d}" stroke="${c}" style="stroke-width:${w}"/>${flecha(x, y, r, c)}`;
/* personaje: piel, pelo, ropa, pelo largo, ánimo */
const cara = (x, y, p, q, ropa, largo, animo = 1) => `<g transform="translate(${x} ${y})">${largo ? `<path d="M-27 -2 Q-34 52 -24 58 H24 Q34 52 27 -2Z" fill="${q}"/>` : ""}<path d="M-40 104 Q-40 50 0 50 Q40 50 40 104Z" fill="${ropa}"/><rect x="-8" y="24" width="16" height="32" fill="${p}"/><circle r="27" fill="${p}"/><path d="M-28 2 Q-32 -32 0 -33 Q32 -32 28 2 Q16 -14 0 -14 Q-16 -14 -28 2Z" fill="${q}"/><circle cx="-10" cy="3" r="3.2" fill="#212121"/><circle cx="10" cy="3" r="3.2" fill="#212121"/><path d="${animo ? "M-8 13 q8 7 16 0" : "M-7 16 q7 -6 14 0"}" fill="none" stroke="#7B3B2B" stroke-width="3" stroke-linecap="round"/></g>`;
const caja = (c, t, d) => `<div class="q" style="--c:${c}"><b>${t}</b>${d}</div>`;

/* pestañas con escena + explicación: items = [ícono, nombre, color, escena 440×350, [[título, texto]…]] · hint = [escena, título, [[título, texto]…]] */
function explora(id, T, E, X, items, hint){ $(T).innerHTML = items.map(x => `<div class="tile" style="--c:${x[2]}">${x[0] ? `<span class="e">${x[0]}</span>` : ""}${x[1]}</div>`).join("");
  crearPestanas($(id), T + " .tile", i => { const x = items[i];
    $(E).innerHTML = `<svg viewBox="0 0 440 350" width="440" height="350" aria-hidden="true">${x ? x[3] : hint[0]}</svg>`;
    $(X).innerHTML = `<h3 style="color:${x ? x[2] : "var(--tema)"}">${x ? x[1] : hint[1]}</h3>` + (x ? x[4] : hint[2]).map(([t, d]) => caja(x ? x[2] : "var(--tema)", t, d)).join(""); }); }

/* mapa mental de 4 ramas: [[color, título, [hojas]]…] */
function crearMapa(M){ $("#mapaC").innerHTML = M.map((m, i) => `<div class="mapC nv" style="--c:${m[0]};left:${38 + i * 256}px"><button>${m[1]}</button>${m[2].map((h, k) => `<div style="--k:${k}">${h}</div>`).join("")}</div>`).join("");
  $$("#mapaC .mapC button").forEach(b => b.addEventListener("click", e => { st(e); b.parentNode.classList.toggle("on"); SND.pop(); }));
  HOOK["s-mapa"] = p => $$("#mapaC .mapC").forEach((c, i) => c.classList.toggle("on", i < p)); }

$$("[data-tm]").forEach(b => b.addEventListener("click", e => { st(e); fijar(+b.dataset.tm * 60); $("#tmGrande").classList.add("on"); SND.pop(); }));
$$("[data-ir]").forEach(b => b.addEventListener("click", e => { st(e); irA(b.dataset.ir); }));
