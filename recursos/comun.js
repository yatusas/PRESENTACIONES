/* Arma las diapositivas de actividades (.actF) y listas de cotejo (.cotF) con el objeto ACT del tema. Va antes de motor.js. */
document.querySelectorAll(".actF").forEach(s => { const n = s.dataset.n, a = ACT[n]; Object.assign(s.dataset, { fondo: "contenido", panel: "14,684", habil: "" });
  s.innerHTML = `<div class="abs actTxt a" style="left:50px;top:34px;width:980px;font-size:19.5px"><b>ACTIVIDAD FORMATIVA ${n}</b>: ${a.t}</div>
  <div class="abs consigna a" style="--i:1;left:50px;top:140px;width:980px;margin:0"><b class="mini">Consigna (resuelve en tu cuaderno)</b><ul id="cons${n}">${a.c.map(x => `<li>${x}</li>`).join("")}</ul></div>
  <div class="abs grupos" style="left:50px;top:510px;width:980px"></div>
  <div class="barra-btn" style="left:50px;top:645px"><button class="btn lleno formarG">👥 Formar grupos</button>${a.min ? `<button class="btn" data-tm="${a.min}">⏱ ${a.min} min: ${a.minT}</button>` : ""}<button class="btn reset" data-reset>↺ Reiniciar</button><span class="pista">Toca cada paso cuando lo terminen.</span></div>`; });

document.querySelectorAll(".cotF").forEach(s => { const n = s.dataset.n, a = ACT[n]; Object.assign(s.dataset, { fondo: "contenido", panel: "14,684", habil: "", cab: "Lista de cotejo · Actividad formativa " + n });
  s.innerHTML = `<div class="abs a" style="left:60px;top:125px;width:960px"><table class="tablaCot" data-cot="af${n}" style="font-size:19px"><tr><th>Criterio</th><th class="c" style="cursor:default">SÍ</th><th class="c" style="cursor:default">NO</th></tr>${a.l.map(x => `<tr><td>${x}</td><td class="c"></td><td class="c"></td></tr>`).join("")}</table></div>
  <div class="barra-btn" style="left:60px;top:645px"><button class="btn reset" data-reset>↺ Reiniciar</button><span class="pista">Toca SÍ o NO en cada criterio.</span></div>`; });
