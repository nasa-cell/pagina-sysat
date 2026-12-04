// Proyectos de SYSAT: datos, íconos y la ventana con las fotos de cada proyecto.
const WHATSAPP = "51941052910";
const F = n => "imagenes/trabajos/" + n + ".jpg";
const TIPOS = { "": "Todos", casa: "Casas", negocio: "Negocios", empresa: "Empresas", colegio: "Colegios" };
const PROYECTOS = [
  { t: "Cámaras exteriores en vivienda", tipo: "casa", lugar: "Vivienda", anio: 2025, n: "3 cámaras", d: "Cámaras en el techo y la fachada que vigilan la calle y la entrada.", fotos: ["camaras-01", "camaras-02", "camaras-03"] },
  { t: "Local con alarma y cámaras", tipo: "negocio", lugar: "Local comercial", anio: 2025, n: "Alarma + cámaras", d: "Cámara exterior y cartel de alarma con grabación de video y monitoreo 24 horas.", fotos: ["camaras-16", "camaras-04"] },
  { t: "Edificio con domos en pasillos", tipo: "empresa", lugar: "Edificio de oficinas", anio: 2025, n: "Domos por piso", d: "Cámaras domo en cada pasillo, junto a la señalización, y cámaras en la terraza.", fotos: ["camaras-07", "camaras-08", "camaras-06"] },
  { t: "Condominio con cámaras domo", tipo: "casa", lugar: "Condominio", anio: 2025, n: "Domos exteriores", d: "Domos en el ingreso y en las áreas comunes del condominio.", fotos: ["camaras-13", "camaras-10"] },
  { t: "Sala de monitoreo y red", tipo: "empresa", lugar: "Oficina", anio: 2025, n: "3 pantallas", d: "Puesto de vigilancia con tres pantallas, gabinete de red ordenado y respaldo de energía.", fotos: ["camaras-12", "camaras-11", "camaras-14"] },
  { t: "Colegio vigilado en una pantalla", tipo: "colegio", lugar: "Colegio", anio: 2026, n: "32 cámaras", d: "Patios, aulas y pasillos vistos a la vez desde una sola pantalla.", fotos: ["camaras-05", "camaras-15"] },
  { t: "Timbre con video y cámara giratoria", tipo: "casa", lugar: "Vivienda", anio: 2026, n: "2 equipos", d: "Timbre con cámara en la puerta y cámara que gira para ver toda la sala.", fotos: ["camaras-09", "intercom-03"] },
  { t: "Edificio con videoporteros", tipo: "casa", lugar: "Edificio de departamentos", anio: 2025, n: "Panel + monitores", d: "Panel de ingreso con teclado y cámara, y monitor en cada departamento.", fotos: ["intercom-01", "intercom-02", "intercom-04"] },
  { t: "Cambio de intercomunicador", tipo: "casa", lugar: "Cayma", anio: 2025, n: "1 panel nuevo", d: "Se retiró el panel antiguo y se puso uno nuevo con teclado, pantalla y luz.", fotos: ["intercom-05", "intercom-06", "intercom-07"] },
  { t: "Aulas con proyector y sonido", tipo: "colegio", lugar: "Colegio", anio: 2024, n: "Proyectores + parlante", d: "Proyectores fijos en el techo y parlante exterior para avisos.", fotos: ["multimedia-02", "multimedia-03", "multimedia-01"] },
  { t: "Laboratorios de cómputo", tipo: "colegio", lugar: "Colegio", anio: 2024, n: "2 laboratorios", d: "Mantenimiento y puesta a punto de las computadoras de los laboratorios.", fotos: ["mantenimiento-01", "mantenimiento-02"] },
  { t: "Red, fibra y antenas", tipo: "empresa", lugar: "Empresa", anio: 2024, n: "Red completa", d: "Gabinete de red, fibra óptica, antena de enlace y revisión eléctrica.", fotos: ["mantenimiento-03", "intercom-08", "mantenimiento-04", "mantenimiento-05"] },
  { t: "Medición de pozo a tierra", tipo: "empresa", lugar: "Empresa", anio: 2024, n: "Pozo a tierra", d: "Medición del pozo a tierra para proteger los equipos de descargas.", fotos: ["electrico-02", "electrico-01", "electrico-03"] },
  { t: "Estudio de suelos en campo", tipo: "empresa", lugar: "Terreno en obra", anio: 2023, n: "1 estudio", d: "Medición del terreno con equipo especial antes de una obra.", fotos: ["suelos-02", "suelos-01", "suelos-03"] }
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function wsp(p) {
  const txt = p ? `Hola SYSAT, vi el proyecto «${p.t}» y quiero uno así.` : "Hola SYSAT, quiero una cotización.";
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;
}

/* números que suben */
function contadores() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const fin = +e.target.dataset.n, t0 = performance.now();
    const paso = t => {
      const k = Math.min(1, (t - t0) / 1400), v = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      e.target.textContent = (e.target.dataset.pre || "") + v + (e.target.dataset.suf || "");
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }), { threshold: .4 });
  $$("[data-n]").forEach(el => io.observe(el));
}

/* aparecer al bajar */
function aparecer() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".rev:not(.visto)").forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) requestAnimationFrame(() => el.classList.add("visto"));
    else io.observe(el);
  });
}

/* filtros con pastilla que se desliza */
function filtros(caja, alCambiar) {
  caja.innerHTML = '<i class="pastilla"></i>' + Object.entries(TIPOS).map(([id, nom]) =>
    `<button type="button" data-t="${id}" class="${id === "" ? "on" : ""}">${nom}</button>`).join("");
  const mover = b => {
    const p = caja.querySelector(".pastilla");
    p.style.width = b.offsetWidth + "px";
    p.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  caja.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    caja.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    mover(b); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    alCambiar(b.dataset.t);
  });
  requestAnimationFrame(() => mover(caja.querySelector("button.on")));
  addEventListener("resize", () => mover(caja.querySelector("button.on")));
}

/* ventana del proyecto con fotos que se pasan */
function ventana() {
  const v = document.createElement("div");
  v.className = "ventana";
  v.innerHTML = `<div class="caja-v" role="dialog" aria-modal="true">
    <button class="cerrar-v" aria-label="Cerrar">${ic("cerrar")}</button>
    <div class="fotos-v"><div class="tira-v"></div><button class="ant" aria-label="Foto anterior">${ic("flecha", "giro")}</button><button class="sig" aria-label="Foto siguiente">${ic("flecha")}</button><span class="num-v"></span><div class="puntos-v"></div></div>
    <div class="info-v"><span class="tipo-v"></span><h3></h3><div class="meta-v"></div><p class="d-v"></p>
    <a class="btn-wsp" target="_blank" rel="noopener">${WSP_LOGO}Quiero uno así</a></div></div>`;
  document.body.append(v);
  let i = 0, n = 0;
  const ir = k => {
    i = (k + n) % n;
    v.querySelector(".tira-v").style.transform = `translateX(${-i * 100}%)`;
    v.querySelectorAll(".puntos-v i").forEach((p, j) => p.classList.toggle("on", j === i));
    v.querySelector(".num-v").textContent = (i + 1) + " / " + n;
  };
  v.querySelector(".ant").onclick = () => ir(i - 1);
  v.querySelector(".sig").onclick = () => ir(i + 1);
  const cerrar = () => { v.classList.remove("abierta"); document.body.style.overflow = ""; };
  v.querySelector(".cerrar-v").onclick = cerrar;
  v.addEventListener("click", e => { if (e.target === v) cerrar(); });
  addEventListener("keydown", e => {
    if (!v.classList.contains("abierta")) return;
    if (e.key === "Escape") cerrar(); if (e.key === "ArrowRight") ir(i + 1); if (e.key === "ArrowLeft") ir(i - 1);
  });
  let x0 = null;
  const fv = v.querySelector(".fotos-v");
  fv.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  fv.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1)); x0 = null; });
  return (p, desde = 0) => {
    n = p.fotos.length;
    v.querySelector(".tira-v").innerHTML = p.fotos.map(f => `<img src="${F(f)}" alt="${p.t}">`).join("");
    v.querySelector(".puntos-v").innerHTML = p.fotos.map(() => "<i></i>").join("");
    v.querySelector(".tipo-v").textContent = TIPOS[p.tipo].replace(/s$/, "");
    v.querySelector("h3").textContent = p.t;
    v.querySelector(".meta-v").innerHTML = datos(p);
    v.querySelector(".d-v").textContent = p.d;
    v.querySelector(".btn-wsp").href = wsp(p);
    ir(desde);
    document.body.style.overflow = "hidden";
    v.classList.add("abierta");
  };
}

/* miniaturas de las demás fotos: así se ven todas, sin repetir ninguna */
function minis(p) {
  return `<span class="minis">${p.fotos.slice(1).map((f, k) => `<img src="${F(f)}" alt="" loading="lazy" data-k="${k + 1}">`).join("")}</span>`;
}

/* íconos de línea (sin emoticones) */
const ICONOS = {
  lugar: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  anio: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  equipo: '<rect x="2.5" y="7" width="14" height="9" rx="2"/><path d="m16.5 10 5-2.5v8l-5-2.5"/><circle cx="9.5" cy="11.5" r="2"/>',
  fotos: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 8"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  escudo: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
  premio: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5"/>',
  herramienta: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  estrella: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  celular: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  casa: '<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  camara: '<path d="M3 7h13l3 3-3 3H3z"/><path d="M8 13v4H5"/><circle cx="7.5" cy="10" r="1.2"/>'
};
const ic = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n]}</svg>`;
const WSP_LOGO = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2z"/></svg>';

/* ficha de datos del proyecto: tres casillas claras */
function datos(p, conAnio = true) {
  const c = (i, et, v) => `<span class="dato">${ic(i)}<span><small>${et}</small><b>${v}</b></span></span>`;
  return `<span class="datos">${c("lugar", "Lugar", p.lugar)}${conAnio ? c("anio", "Año", p.anio) : ""}${c("equipo", "Equipos", p.n)}</span>`;
}
/* pone los íconos en el HTML fijo */
document.addEventListener("DOMContentLoaded", () => {
  $$("[data-ic]").forEach(el => el.insertAdjacentHTML("afterbegin", el.dataset.ic === "wsp" ? WSP_LOGO : ic(el.dataset.ic)));
});
/* al terminar de cargar las letras, se vuelven a medir menú y filtros */
if (document.fonts) {
  const remedir = () => dispatchEvent(new Event("resize"));
  document.fonts.addEventListener("loadingdone", remedir);
  addEventListener("load", () => document.fonts.ready.then(remedir));
}

// Menú: franja de contacto y barra con pastilla; en celular, panel a pantalla completa.
(() => {
  const SITIO = "index.html";
  const DESTINO = { "Inicio": SITIO, "Catálogo": "catalogo.html", "Ofertas": SITIO + "#ofertas", "Arma tu kit": SITIO + "#kit", "Proyectos": "#inicio-proyectos", "Contacto": SITIO + "#contacto" };
  const LINKS = Object.keys(DESTINO);
  const enlace = l => `href="${DESTINO[l]}"`;
  const ACTIVO = "Proyectos";
  const TEL = "941 052 910";
  document.body.insertAdjacentHTML("afterbegin", `
<div class="m-franja"><div class="m-franja-in">
  <span>${ic("tel")}${TEL}</span><span>${ic("escudo")}Instalación con garantía</span><span class="m-sep">${ic("reloj")}Respondemos rápido por WhatsApp</span>
</div></div>
<header class="m-barra" id="mBarra">
  <a class="marca" href="${SITIO}"><span class="logo"></span><span>SYSAT<small>Servicios en Tecnología</small></span></a>
  <nav class="m-links" id="mLinks"><i class="m-pastilla"></i>${LINKS.map(l => `<a ${enlace(l)} class="${l === ACTIVO ? "on" : ""}">${l}</a>`).join("")}</nav>
  <div class="m-acc">
    <a class="m-tel" href="tel:+51941052910" aria-label="Llamar al ${TEL}" title="Llamar al ${TEL}">${ic("tel")}</a>
    <a class="m-cta" href="${wsp()}" target="_blank" rel="noopener">${WSP_LOGO}<span>Cotizar</span></a>
    <button class="m-boton" id="mBoton" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i></button>
  </div>
</header>
<div class="m-panel" id="mPanel" aria-hidden="true">
  <nav>${LINKS.map((l, k) => `<a ${enlace(l)} class="${l === ACTIVO ? "on" : ""}" style="--d:${k * 55}ms"><small>0${k + 1}</small>${l}${ic("flecha")}</a>`).join("")}</nav>
  <div class="m-contacto" style="--d:380ms">
    <a href="tel:+51941052910">${ic("tel")}<span><small>Llamar</small>${TEL}</span></a>
    <a href="${wsp()}" target="_blank" rel="noopener" class="v">${WSP_LOGO}<span><small>WhatsApp</small>Cotizar ahora</span></a>
  </div>
</div>`);
  const links = $("#mLinks"), pas = links.querySelector(".m-pastilla");
  const pon = a => { pas.style.width = a.offsetWidth + "px"; pas.style.transform = `translateX(${a.offsetLeft}px)`; };
  const activo = () => links.querySelector("a.on");
  links.querySelectorAll("a").forEach(a => a.addEventListener("mouseenter", () => pon(a)));
  links.addEventListener("mouseleave", () => pon(activo()));
  requestAnimationFrame(() => pon(activo()));
  addEventListener("resize", () => pon(activo()));
  addEventListener("scroll", () => document.body.classList.toggle("m-bajo", scrollY > 30), { passive: true });
  const boton = $("#mBoton");
  const abrirMenu = si => { document.body.classList.toggle("m-abierto", si); boton.setAttribute("aria-expanded", si); document.body.style.overflow = si ? "hidden" : ""; };
  boton.onclick = () => abrirMenu(!document.body.classList.contains("m-abierto"));
  $$("#mPanel nav a, #mPanel .m-contacto a").forEach(a => a.addEventListener("click", () => abrirMenu(false)));
  /* «Proyectos» sube al comienzo de esta página */
  document.addEventListener("click", e => { const a = e.target.closest('a[href="#inicio-proyectos"]'); if (!a) return; e.preventDefault(); abrirMenu(false); scrollTo({ top: 0, behavior: "smooth" }); });
})();

/* fotos de trabajos a los lados del título */
$("#fotosFondo").innerHTML = ["camaras-04", "camaras-13", "intercom-01", "camaras-12"].map(f => `<img src="${F(f)}" alt="">`).join("");

/* en celular las fotos van debajo del texto, en abanico */
if (matchMedia("(max-width:760px)").matches) { const ff = $("#fotosFondo"); ff.classList.add("en-m"); $(".portada .sub").after(ff); }
if ($("#wspHero")) $("#wspHero").href = wsp();
if ($(".acc-m") && "IntersectionObserver" in window) new IntersectionObserver(([e]) => $("#flotante").classList.toggle("oculto", e.isIntersecting)).observe($(".acc-m"));
const abrir = ventana();

/* la última tarjeta se estira para que no quede un hueco al final */
function sinHueco() {
  const rej = $("#rejilla"), u = rej.lastElementChild; if (!u) return;
  u.style.gridColumn = "";
  const cols = getComputedStyle(rej).gridTemplateColumns.split(" ").length; if (cols < 2) return;
  const r = rej.getBoundingClientRect(), a = u.getBoundingClientRect();
  if (r.right - a.right > 20) u.style.gridColumn = Math.round((a.left - r.left) / (r.width / cols)) + 1 + " / -1";
}
addEventListener("resize", sinHueco);
function pintar(tipo, animar) {
  const lista = PROYECTOS.filter(p => !tipo || p.tipo === tipo);
  const rej = $("#rejilla");
  const forma = k => k === 0 ? "grande" : (k === 5 || k === 9) ? "ancha" : "";
  const poner = () => {
    rej.innerHTML = lista.map((p, k) => `<button data-tipo="${p.tipo}" class="tarjeta ${forma(k)} ${animar ? "entra" : "rev"}" style="animation-delay:${k * 60}ms;transition-delay:${(k % 3) * 90}ms" data-i="${PROYECTOS.indexOf(p)}">
      <div class="foto"><img src="${F(p.fotos[0])}" alt="${p.t}" loading="lazy"><span class="chip">${TIPOS[p.tipo].replace(/s$/, "")}</span><span class="cuenta">${ic("fotos")} ${p.fotos.length} fotos</span></div>
      <div class="txt"><h3>${p.t}</h3>${datos(p)}<span class="d">${p.d}</span>${minis(p)}<span class="ver">Ver proyecto ${ic("flecha")}</span></div></button>`).join("");
    aparecer(); sinHueco();
  };
  if (!animar) return poner();
  rej.querySelectorAll(".tarjeta").forEach(t => t.classList.add("sale"));
  setTimeout(poner, 230);
}
$("#rejilla").addEventListener("click", e => { const t = e.target.closest(".tarjeta"); if (t) abrir(PROYECTOS[t.dataset.i], +(e.target.dataset.k || 0)); });
filtros($("#filtros"), t => pintar(t, true));
pintar("", false);
$("#wspFinal").href = $("#flotante").href = wsp();
if ($("#wspPie")) $("#wspPie").href = wsp();
contadores(); aparecer();
