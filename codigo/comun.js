// Partes que comparten el inicio y el catálogo: tarjetas, detalle, carrito y WhatsApp.
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const porId = id => PRODUCTOS.find(p => p.id === id) || (typeof KITS !== "undefined" ? KITS.find(k => k.id === id) : undefined);
/* fotos livianas: «mini» para tarjetas, «medio» para el detalle y «grande» (la original) solo para la lupa */
const fotoDe = (p, t = "mini") => p.foto
  ? (t === "grande" ? p.foto : p.foto.replace("imagenes/kits/", "imagenes/kits/mini/"))
  : "imagenes/productos/" + (t === "grande" ? "" : t + "/") + p.id + ".webp";
const LLAVE = "sysat-carrito";

/* ---------- piezas fijas de la página ---------- */
document.body.insertAdjacentHTML("beforeend", `
<div class="sombra" id="sombra"></div>
<aside class="panel" id="panel" aria-label="Carrito de cotización">
  <div class="cab"><h3>🛒 Mi selección</h3><button id="cerrarPanel" aria-label="Cerrar">✕</button></div>
  <div class="lista" id="listaCarrito"></div>
  <div class="pie" id="pieCarrito">
    <div class="total" id="totalCarrito"></div>
    <input id="nombreCliente" placeholder="Tu nombre (opcional)" autocomplete="name">
    <input id="lugarCliente" placeholder="Distrito o ciudad (opcional)">
    <button class="btn-wsp" id="verResumen" type="button" aria-haspopup="dialog">${iconoWsp(22)} Ver resumen</button>
    <button class="vaciar" id="vaciar">Vaciar selección</button>
  </div>
</aside>
<dialog class="resumen-seleccion" id="resumenSeleccion" aria-labelledby="tituloResumen">
  <header>
    <h3 id="tituloResumen">Resumen de mi selección</h3>
    <form method="dialog"><button class="cerrar-resumen" aria-label="Cerrar resumen">✕</button></form>
  </header>
  <div class="vista-resumen"><img id="imagenResumen" alt="Imagen con los equipos y cantidades de la solicitud"></div>
  <footer>
    <p id="ayudaResumen" role="status"></p>
    <div class="acciones-resumen">
      <button class="btn-wsp" type="button" id="enviarResumen">${iconoWsp(20)} Enviar por WhatsApp</button>
      <a class="enlace-descarga" id="descargarResumen" download="seleccion-sysat.png">Descargar imagen</a>
    </div>
  </footer>
</dialog>
<div class="velo" id="velo"></div>
<div class="aviso" id="aviso"></div>
<div class="flotantes">
  <a class="wsp" id="wspFlotante" href="#" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${iconoWsp(30)}</a>
</div>`);

function iconoWsp(t) {
  return `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>`;
}

/* ---------- WhatsApp ---------- */
function abrirWsp(texto) {
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
}
$("#wspFlotante").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola SYSAT, quiero una cotización.")}`;
function cotizarUno(id) {
  const p = porId(id);
  abrirWsp(`Hola SYSAT, quiero cotizar:\n• ${p.marca} ${p.modelo} (${p.nombre})\n\n¿Me pueden dar precio con instalación?`);
}

/* ---------- carrito ---------- */
let carrito = {};
try { carrito = JSON.parse(localStorage.getItem(LLAVE)) || {}; } catch { carrito = {}; }
for (const id in carrito) if (!porId(id) || !(carrito[id] > 0)) delete carrito[id];

function guardar() { try { localStorage.setItem(LLAVE, JSON.stringify(carrito)); } catch {} pintarCarrito(); }
function totalUnidades() { return Object.values(carrito).reduce((a, b) => a + b, 0); }
function agregar(id, boton) {
  carrito[id] = (carrito[id] || 0) + 1; guardar();
  avisar(`✔ ${porId(id).nombre} agregado`);
  $$(".btn-carrito").forEach(b => { b.classList.remove("salta"); b.offsetWidth; b.classList.add("salta"); });
  if (boton) { boton.classList.add("hecho"); setTimeout(() => boton.classList.remove("hecho"), 900); }
}
function cambiar(id, d) { carrito[id] = (carrito[id] || 0) + d; if (carrito[id] <= 0) delete carrito[id]; guardar(); }

function pintarCarrito() {
  const n = totalUnidades();
  $$(".btn-carrito .num").forEach(e => e.textContent = n);
  const ids = Object.keys(carrito);
  $("#listaCarrito").innerHTML = ids.length ? ids.map(id => {
    const p = porId(id);
    return `<div class="item"><img src="${fotoDe(p)}" alt=""><div><b>${p.nombre}</b><small>${p.marca} · ${p.modelo}</small></div>
      <div class="cant"><button data-d="-1" data-id="${id}" aria-label="Quitar uno">−</button><span>${carrito[id]}</span><button data-d="1" data-id="${id}" aria-label="Agregar uno">+</button></div>
      <button class="quitar" data-quitar="${id}">Quitar</button></div>`;
  }).join("") : `<div class="carrito-vacio"><b>🛒</b>Aún no elegiste productos.<br>Toca <b style="display:inline;font-size:inherit">+</b> en los que te interesen.</div>`;
  $("#totalCarrito").textContent = ids.length ? `${ids.length} producto${ids.length > 1 ? "s" : ""} · ${n} unidad${n > 1 ? "es" : ""}` : "";
  $("#verResumen").disabled = !ids.length;
  $("#vaciar").style.display = ids.length ? "" : "none";
}
$("#listaCarrito").addEventListener("click", e => {
  const b = e.target.closest("[data-d]"); if (b) cambiar(b.dataset.id, +b.dataset.d);
  const q = e.target.closest("[data-quitar]"); if (q) { delete carrito[q.dataset.quitar]; guardar(); }
});
$("#vaciar").onclick = () => { carrito = {}; guardar(); };
const resumen = $("#resumenSeleccion");
const enviarResumen = $("#enviarResumen");
const descargarResumen = $("#descargarResumen");
const ayudaResumen = $("#ayudaResumen");
const esCelular = matchMedia("(pointer:coarse)").matches;
let archivoResumen;
let urlResumen;
let mensajeResumen = "";

function abrirChatSysat(texto) {
  const destino = esCelular
    ? "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto)
    : "https://web.whatsapp.com/send?phone=" + WHATSAPP + "&text=" + encodeURIComponent(texto);
  window.open(destino, "_blank", "noopener");
}

$("#verResumen").addEventListener("click", () => {
  const elementos = Object.entries(carrito).map(([id,cantidad]) => ({producto:porId(id),cantidad}));
  if (!elementos.length || resumen.open) return;
  const datos = {
    nombre:$("#nombreCliente").value.trim(),
    lugar:$("#lugarCliente").value.trim()
  };
  try {
    archivoResumen = crearImagenSeleccion(elementos,datos);
    urlResumen = URL.createObjectURL(archivoResumen);
  } catch {
    avisar("No se pudo generar la imagen. Inténtalo de nuevo.");
    return;
  }
  $("#imagenResumen").src = urlResumen;
  descargarResumen.href = urlResumen;
  const saludo = datos.nombre ? "Hola SYSAT, soy " + datos.nombre + "." : "Hola SYSAT.";
  mensajeResumen = saludo + " Les envío mi selección para cotizar con instalación.";
  enviarResumen.disabled = false;
  ayudaResumen.textContent = esCelular
    ? "Toca el botón y elige WhatsApp para enviar la imagen a SYSAT."
    : "Toca el botón: la imagen se copia sola y se abre el chat de SYSAT.";
  resumen.showModal();
});

// Celular: menú Compartir con la imagen. PC: copia la imagen y abre WhatsApp Web.
enviarResumen.addEventListener("click", async () => {
  if (!archivoResumen) return;
  enviarResumen.disabled = true;
  try {
    if (esCelular && navigator.canShare?.({files:[archivoResumen]})) {
      try {
        await navigator.share({files:[archivoResumen],text:mensajeResumen});
      } catch (error) {
        if (error.name !== "AbortError") abrirChatSysat(mensajeResumen);
      }
      return;
    }
    let copiada = false;
    let causa = "este navegador no permite copiar imágenes";
    if (navigator.clipboard?.write && window.ClipboardItem) {
      try {
        await navigator.clipboard.write([new ClipboardItem({"image/png":archivoResumen})]);
        copiada = true;
      } catch {
        causa = location.protocol === "file:"
          ? "la página está abierta como archivo; en la página publicada sí se copia"
          : "el navegador bloqueó el portapapeles";
      }
    }
    abrirChatSysat(mensajeResumen);
    if (copiada) {
      ayudaResumen.innerHTML = esCelular
        ? "✔ <b>Imagen copiada.</b> En el chat mantén presionado, elige <b>Pegar</b> y Enviar."
        : "✔ <b>Imagen copiada.</b> En el chat pulsa <b>Ctrl+V</b> y Enviar.";
    } else {
      descargarResumen.click();
      ayudaResumen.textContent = "No se pudo copiar (" + causa + "). Se descargó la imagen: adjúntala en el chat.";
    }
  } finally {
    enviarResumen.disabled = false;
  }
});
resumen.addEventListener("close", () => {
  $("#imagenResumen").removeAttribute("src");
  descargarResumen.removeAttribute("href");
  if (urlResumen) URL.revokeObjectURL(urlResumen);
  urlResumen = archivoResumen = undefined;
});
function abrirPanel() { $("#panel").classList.add("abierto"); $("#sombra").classList.add("ver"); }
function cerrarPanel() { $("#panel").classList.remove("abierto"); $("#sombra").classList.remove("ver"); }
$("#cerrarPanel").onclick = cerrarPanel; $("#sombra").onclick = cerrarPanel;
document.addEventListener("click", e => { if (e.target.closest(".btn-carrito")) abrirPanel(); });

let tAviso;
function avisar(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("ver"); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("ver"), 1800); }

/* ---------- tarjetas ---------- */
function tarjeta(p) {
  return `<article class="prod aparece" data-id="${p.id}">
    <span class="tipo">${CATEGORIAS[p.cat]}</span>
    <div class="foto" data-ver="${p.id}"><img src="${fotoDe(p)}" alt="${p.nombre}" loading="lazy"></div>
    <div class="m">${p.marca}</div><h3>${p.nombre}</h3><div class="mod">${p.modelo}</div>
    <div class="pie"><button class="ver" data-ver="${p.id}">Ver detalle ›</button><button class="mas" data-agregar="${p.id}" aria-label="Agregar ${p.nombre} a mi selección" title="Agregar a mi selección">+</button></div>
    <div class="brillo"></div></article>`;
}
let listaActual = PRODUCTOS;
/* las tarjetas se ponen de a poco al bajar: así solo se descargan las fotos que se van a ver */
const LOTE = 12;
let vigiaLote = null;
function pintarTarjetas(contenedor, lista) {
  listaActual = lista;
  contenedor.innerHTML = "";
  if (vigiaLote) { vigiaLote.disconnect(); vigiaLote = null; }
  contenedor.parentNode.querySelectorAll(".vigia-lote").forEach(v => v.remove());
  let puestos = 0;
  const poner = () => { const antes = contenedor.children.length; contenedor.insertAdjacentHTML("beforeend", lista.slice(puestos, puestos + LOTE).map(tarjeta).join("")); puestos += LOTE; prepararTarjetas([...contenedor.children].slice(antes)); };
  poner();
  if (puestos < lista.length && "IntersectionObserver" in window) {
    const vigia = document.createElement("div"); vigia.className = "vigia-lote"; contenedor.after(vigia);
    vigiaLote = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; poner(); if (puestos >= lista.length) { vigiaLote.disconnect(); vigia.remove(); } }, { rootMargin: "600px 0px" });
    vigiaLote.observe(vigia);
  } else while (puestos < lista.length) poner();
}
function prepararTarjetas(tarjetas) {
  tarjetas.forEach(el => {
    if (matchMedia("(hover:hover)").matches) {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(700px) rotateY(${(x - .5) * 12}deg) rotateX(${(.5 - y) * 12}deg) translateY(-6px)`;
        el.style.setProperty("--gx", x * 100 + "%"); el.style.setProperty("--gy", y * 100 + "%");
      });
      el.addEventListener("pointerleave", () => el.style.transform = "");
    }
    mirar(el);
  });
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-agregar]"); if (a) { agregar(a.dataset.agregar, a); return; }
  const v = e.target.closest("[data-ver]"); if (v) abrirDetalle(v.dataset.ver);
  const c = e.target.closest("[data-cotizar]"); if (c) cotizarUno(c.dataset.cotizar);
});

/* ---------- detalle ---------- */
let enDetalle = null;
function abrirDetalle(id) {
  const lista = listaActual.some(p => p.id === id) ? listaActual : PRODUCTOS;
  enDetalle = { id, lista };
  const p = porId(id);
  $("#velo").innerHTML = `<div class="detalle" role="dialog" aria-label="${p.nombre}"><button class="cerrar" aria-label="Cerrar">✕</button>
    <div class="zoom"><img src="${fotoDe(p, "medio")}" data-grande="${fotoDe(p, "grande")}" alt="${p.nombre}"><button class="lupa" type="button" data-lupa aria-label="Ver la foto grande con zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6"/></svg></button></div>
    <div class="detalle-info"><span class="chip">${CATEGORIAS[p.cat]}</span><div class="m">${p.marca}</div><h2>${p.nombre}</h2><div class="mod">${p.modelo}</div>
    <ul>${p.car.map(c => `<li>${c}</li>`).join("")}</ul>
    <div class="botones"><button class="btn-agregar" data-agregar="${p.id}">+ Agregar a mi selección</button>
    <button class="cotizar" data-cotizar="${p.id}">Cotizar por WhatsApp</button>
    <a class="btn-borde" href="${CATALOGO_URL}#p=${p.pag}" target="_blank" rel="noopener">Ver en catálogo (pág. ${p.pag})</a></div>
    <div class="flechas"><button data-paso="-1">‹ Anterior</button><button data-paso="1">Siguiente ›</button></div></div></div>`;
  $("#velo").classList.add("abierto");
  const z = $("#velo .zoom"), im = z.querySelector("img");
  z.onpointermove = e => { const r = z.getBoundingClientRect(); im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; im.style.transform = "scale(2.3)"; };
  z.onpointerleave = () => im.style.transform = "";
  /* en celular, tocar la foto abre la lupa */
  if (!matchMedia("(hover:hover)").matches) { z.onpointermove = null; im.onclick = () => abrirLupa(im.dataset.grande || im.src, p.nombre); }
}

/* ---------- lupa: foto a pantalla completa, se acerca con dos dedos o con doble toque y se mueve arrastrando ---------- */
const lupa = document.createElement("div");
lupa.className = "visor-lupa";
lupa.innerHTML = `<img alt=""><button class="cerrar-lupa" type="button" aria-label="Cerrar">✕</button><div class="lupa-botones"><button type="button" data-z="-1" aria-label="Alejar">−</button><button type="button" data-z="1" aria-label="Acercar">+</button></div><p class="lupa-ayuda">Junta o separa dos dedos para acercar. Doble toque para acercar o volver.</p>`;
document.body.append(lupa);
const lupaImg = lupa.querySelector("img");
let lz = 1, lx = 0, ly = 0;
const dedos = new Map(); let dist0 = 0, z0 = 1, ultimoToque = 0;
function lupaPoner(animar) {
  const r = lupa.getBoundingClientRect(), mx = (lz - 1) * r.width / 2, my = (lz - 1) * r.height / 2;
  lx = Math.max(-mx, Math.min(mx, lx)); ly = Math.max(-my, Math.min(my, ly));
  lupaImg.style.transition = animar ? "transform .25s" : "none";
  lupaImg.style.transform = `translate(${lx}px,${ly}px) scale(${lz})`;
}
function lupaZoom(nz, cx, cy, animar) {
  const r = lupa.getBoundingClientRect(); nz = Math.max(1, Math.min(5, nz));
  const ox = cx - r.left - r.width / 2, oy = cy - r.top - r.height / 2;
  lx = ox - (ox - lx) * nz / lz; ly = oy - (oy - ly) * nz / lz; lz = nz; lupaPoner(animar);
}
function abrirLupa(src, texto) { lupaImg.src = src; lupaImg.alt = texto || ""; lz = 1; lx = ly = 0; lupaPoner(false); lupa.classList.add("abierta"); }
function cerrarLupa() { lupa.classList.remove("abierta"); dedos.clear(); }
lupa.addEventListener("click", e => {
  if (e.target.closest(".cerrar-lupa")) return cerrarLupa();
  const b = e.target.closest("[data-z]"); if (b) { const r = lupa.getBoundingClientRect(); lupaZoom(lz * (b.dataset.z > 0 ? 1.6 : 1 / 1.6), r.left + r.width / 2, r.top + r.height / 2, true); }
});
lupa.addEventListener("pointerdown", e => {
  if (e.target.closest("button")) return;
  lupa.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (dedos.size === 2) { const [a, c] = [...dedos.values()]; dist0 = Math.hypot(a.x - c.x, a.y - c.y); z0 = lz; }
  if (dedos.size === 1) { const t = Date.now(); if (t - ultimoToque < 300) lupaZoom(lz > 1.2 ? 1 : 2.5, e.clientX, e.clientY, true); ultimoToque = t; }
});
lupa.addEventListener("pointermove", e => {
  const d = dedos.get(e.pointerId); if (!d) return;
  if (dedos.size === 2) {
    d.x = e.clientX; d.y = e.clientY; const [a, c] = [...dedos.values()];
    lupaZoom(z0 * Math.hypot(a.x - c.x, a.y - c.y) / dist0, (a.x + c.x) / 2, (a.y + c.y) / 2, false);
  } else if (lz > 1) { lx += e.clientX - d.x; ly += e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; lupaPoner(false); }
});
["pointerup", "pointercancel"].forEach(t => lupa.addEventListener(t, e => dedos.delete(e.pointerId)));
lupa.addEventListener("wheel", e => { e.preventDefault(); lupaZoom(lz * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY, false); }, { passive: false });
document.addEventListener("click", e => { const b = e.target.closest("[data-lupa]"); if (b) { e.stopPropagation(); const im = b.parentNode.querySelector("img"); abrirLupa(im.dataset.grande || im.src, im.alt); } }, true);
addEventListener("keydown", e => { if (e.key === "Escape" && lupa.classList.contains("abierta")) { e.stopImmediatePropagation(); cerrarLupa(); } }, true);
function pasoDetalle(d) {
  if (!enDetalle) return;
  const l = enDetalle.lista, i = l.findIndex(p => p.id === enDetalle.id);
  abrirDetalle(l[(i + d + l.length) % l.length].id);
}
function verFoto(src, texto) {
  $("#velo").innerHTML = `<div style="position:relative"><button class="cerrar" aria-label="Cerrar">✕</button><img class="foto-grande" src="${src}" alt="${texto || ""}"></div>`;
  $("#velo").classList.add("abierto"); enDetalle = null;
}
function cerrarVelo() { $("#velo").classList.remove("abierto"); enDetalle = null; }
$("#velo").addEventListener("click", e => {
  if (e.target.id === "velo" || e.target.closest(".cerrar")) cerrarVelo();
  const f = e.target.closest("[data-paso]"); if (f) pasoDetalle(+f.dataset.paso);
});
addEventListener("keydown", e => {
  if (e.key === "Escape" && !resumen.open) { cerrarVelo(); cerrarPanel(); }
  if (!$("#velo").classList.contains("abierto") || !enDetalle) return;
  if (e.key === "ArrowRight") pasoDetalle(1);
  if (e.key === "ArrowLeft") pasoDetalle(-1);
});

/* ---------- aparecer al bajar ---------- */
const observador = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("visto"); observador.unobserve(x.target); } }), { threshold: .1 }) : null;
function mirar(el) { observador ? observador.observe(el) : el.classList.add("visto"); }
$$(".aparece").forEach(mirar);

pintarCarrito();
