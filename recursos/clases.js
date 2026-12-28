/* Un tema = varias clases de días distintos. Arma, con el arreglo CLASES del tema (config.js):
   .claMenu (elegir la clase) · .claRec[data-k] (recordar la clase anterior) · .claHoy[data-k] (propósito del día)
   .claLec[data-k] (minuto de lectura) · .claMeta[data-k] (metacognición dinámica con su propio ticket).
   Va después de config.js y ANTES de motor.js. tema.js llama a prepararClases() antes de iniciar(). */
CONFIG.ticket = Object.fromEntries(CLASES.map((c, i) => [i + 1, c.ticket]));
{
  const CAJA = { fondo: "contenido", panel: "14,684", habil: "" };
  const todos = (q, f) => document.querySelectorAll(q).forEach(s => f(s, +s.dataset.k, CLASES[s.dataset.k - 1]));
  todos(".claMenu", s => { Object.assign(s.dataset, CAJA, { cab: CONFIG.titulo_menu, min: "0.5", t: "¿Qué clase toca hoy?" });
    const n = CLASES.length, w = (990 - (n - 1) * 20) / n;
    s.innerHTML = `<div class="abs a claP">¿Qué clase toca hoy?</div>` + CLASES.map((c, i) => `<button class="claB a" data-ir="${c.ini}" style="--i:${i + 1};--c:${c.c};left:${40 + i * (w + 20)}px;width:${w}px">
      <span class="claN">Clase ${i + 1}</span><span class="claI">${c.ic}</span><b>${c.t}</b><span class="claL">${c.pts.map(p => `<i>${p}</i>`).join("")}</span><span class="claA">${c.prod[0]} ${c.prod[1]}</span></button>`).join("")
      + `<div class="abs a claF" style="--i:${n + 1}">Toca una clase para empezar. Con ⌂ vuelves a esta página.</div>`; });
  todos(".claRec", (s, k, c) => { Object.assign(s.dataset, CAJA, { cab: "Recordamos la clase anterior", min: "3", t: `Clase ${k} · Recordamos` });
    s.innerHTML = `<div class="claQ" style="left:50px;top:130px;width:970px"></div>`; });
  todos(".claHoy", (s, k, c) => { Object.assign(s.dataset, CAJA, { cab: `Clase ${k} · ${c.t}`, min: "2", t: `Clase ${k} · Propósito de hoy`, pasos: "3" });
    s.innerHTML = [["❓", "Pregunta de la historia", c.preg], ["🎯", "Hoy vamos a…", c.prop], [c.prod[0], "Al final harás…", c.prod[2]]].map(([e, t, d], i) =>
      `<div class="card claH" data-p="${i + 1}" style="--c:${c.c};top:${126 + i * 168}px"><span class="flota">${e}</span><div><b>${t}</b>${d}</div></div>`).join("")
      + `<div class="barra-btn" style="left:40px;top:645px"><button class="btn" data-mas>➜ Siguiente</button><button class="btn" data-todo>Mostrar todo</button><button class="btn reset" data-reset>↺ Reiniciar</button></div>`; });
  todos(".claLec", (s, k, c) => { const n = c.lec.length; Object.assign(s.dataset, CAJA, { cab: "Minuto de lectura", min: "10", t: `Clase ${k} · Minuto de lectura`, pasos: n - 1 });
    s.innerHTML = `<div class="abs a" style="left:40px;top:108px;width:990px;font-size:20px;text-align:center">Completa la teoría con tu <b>${CONFIG.separata}</b> impresa: busca la respuesta a cada pregunta.</div>
      ${n > 1 ? `<div class="abs lecTabs a" style="--i:1">${c.lec.map(l => `<button class="btn">${l[1]}</button>`).join("")}</div>` : ""}
      <div class="abs card a lecX" style="--i:2;left:40px;top:${n > 1 ? 208 : 160}px;width:990px;height:${n > 1 ? 290 : 330}px"></div>
      <div class="reloj" data-min="10" style="left:40px;top:516px;width:990px"></div>`; });
  todos(".claMeta", (s, k, c) => { Object.assign(s.dataset, { fondo: "contenido", panel: "61,623", habil: "", min: c.mm || "5", t: `Clase ${c.num || k} · Metacognición`, pasos: "2" });
    s.innerHTML = `<div class="cajaT izq" style="left:68px;top:73px;width:945px;height:52px"><b style="color:var(--granate);font-size:15px">Metacognición · Misión en 3 etapas · Clase ${c.num || k}: ${c.t}</b></div><div class="mision" data-r="${k}"></div>`; });
}
function prepararClases(){
  $$(".claRec").forEach(s => { RESET[s.id] = crearQuiz($(".claQ", s), CLASES[s.dataset.k - 1].rec, { v: "✔ Verdadero", f: "✘ Falso" }, "¿Verdadero o falso?"); });
  $$(".claLec").forEach(s => { const L = CLASES[s.dataset.k - 1].lec, bs = $$(".lecTabs .btn", s), x = $(".lecX", s);
    bs.forEach((b, i) => b.addEventListener("click", e => { st(e); paso = i; pintarPasos(); SND.pop(); }));
    HOOK[s.id] = p => { const l = L[Math.min(p, L.length - 1)]; x.style.setProperty("--c", l[0]); bs.forEach((b, i) => b.classList.toggle("lleno", i === p));
      x.innerHTML = `<b style="font-family:Nunito;font-size:25px;color:${l[0]}">📖 ${l[1]}</b><ul class="lecU">${l[2].map(q => `<li>${q}</li>`).join("")}</ul>`; }; });
}
