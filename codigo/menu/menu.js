// Menú común de las tres páginas: franja de contacto, barra con pastilla y,
// en celular, panel a pantalla completa. Se pone con:
// <script src="codigo/menu/menu.js" data-activo="Inicio" data-seleccion data-espacio></script>
(() => {
  const yo = document.currentScript;
  const ACTIVO = yo.dataset.activo || "";
  const conSeleccion = yo.hasAttribute("data-seleccion");
  if (yo.hasAttribute("data-espacio")) document.documentElement.classList.add("menu-espacio");

  const TEL = "941 052 910", NUM = "51941052910";
  const WSP = "https://wa.me/" + NUM + "?text=" + encodeURIComponent("Hola SYSAT, quiero una cotización.");
  const IC = {
    tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    escudo: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    bolsa: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>'
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const LOGO_WSP = '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2z"/></svg>';

  const enInicio = ACTIVO === "Inicio";
  const DESTINO = { "Inicio": "index.html", "Catálogo": "catalogo.html", "Ofertas": (enInicio ? "" : "index.html") + "#ofertas", "Arma tu kit": (enInicio ? "" : "index.html") + "#kit", "Proyectos": "proyectos.html", "Contacto": (enInicio ? "" : "index.html") + "#contacto" };
  const LINKS = Object.keys(DESTINO);
  const link = (l, extra = "") => `<a href="${DESTINO[l]}"${l === ACTIVO ? ' class="on" aria-current="page"' : ""}${extra}>`;
  const seleccion = conSeleccion ? `<button class="btn-carrito m-sel" type="button" aria-label="Ver mi selección" aria-controls="panel">${ic("bolsa")}<span class="txt">Mi selección</span><span class="num">0</span></button>` : "";

  document.body.insertAdjacentHTML("afterbegin", `
<div class="m-franja"><div class="m-franja-in">
  <span>${ic("tel")}${TEL}</span><span>${ic("escudo")}Instalación con garantía</span><span class="m-sep">${ic("reloj")}Respondemos rápido por WhatsApp</span>
</div></div>
<header class="m-barra" id="mBarra">
  <a class="marca" href="index.html"><img class="logo" src="codigo/menu/logo.png" alt="" width="40" height="40"><span>SYSAT<small>Servicios en Tecnología</small></span></a>
  <nav class="m-links" id="mLinks" aria-label="Navegación principal"><i class="m-pastilla"></i>${LINKS.map(l => link(l) + l + "</a>").join("")}</nav>
  <div class="m-acc">
    ${seleccion}
    <a class="m-tel" href="tel:+${NUM}" aria-label="Llamar al ${TEL}" title="Llamar al ${TEL}">${ic("tel")}</a>
    <a class="m-cta" href="${WSP}" target="_blank" rel="noopener" aria-label="Cotizar por WhatsApp">${LOGO_WSP}<span>Cotizar</span></a>
    <button class="m-boton" id="mBoton" type="button" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i></button>
  </div>
</header>
<div class="m-panel" id="mPanel">
  <nav aria-label="Menú">${LINKS.map((l, k) => link(l, ` style="--d:${k * 55}ms"`) + l + ic("flecha") + "</a>").join("")}</nav>
  <div class="m-contacto" style="--d:380ms">
    <a href="tel:+${NUM}">${ic("tel")}<span><small>Llamar</small>${TEL}</span></a>
    <a href="${WSP}" target="_blank" rel="noopener" class="v">${LOGO_WSP}<span><small>WhatsApp</small>Cotizar ahora</span></a>
  </div>
</div>`);

  const links = document.getElementById("mLinks"), pas = links.querySelector(".m-pastilla");
  const activo = () => links.querySelector("a.on");
  const pon = a => { if (!a) { pas.style.opacity = 0; return; } pas.style.opacity = 1; pas.style.width = a.offsetWidth + "px"; pas.style.transform = `translateX(${a.offsetLeft}px)`; };
  links.querySelectorAll("a").forEach(a => a.addEventListener("mouseenter", () => pon(a)));
  links.addEventListener("mouseleave", () => pon(activo()));
  requestAnimationFrame(() => pon(activo()));
  addEventListener("resize", () => pon(activo()));
  if (document.fonts) document.fonts.ready.then(() => pon(activo()));
  const bajo = () => document.documentElement.classList.toggle("m-bajo", scrollY > 30);
  addEventListener("scroll", bajo, { passive: true }); bajo();

  const boton = document.getElementById("mBoton");
  const abrirMenu = si => { document.documentElement.classList.toggle("m-abierto", si); boton.setAttribute("aria-expanded", si); boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú"); document.body.style.overflow = si ? "hidden" : ""; };
  boton.onclick = () => abrirMenu(!document.documentElement.classList.contains("m-abierto"));
  document.querySelectorAll("#mPanel a").forEach(a => a.addEventListener("click", () => abrirMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") abrirMenu(false); });
  /* en la página activa, el enlace sube al comienzo */
  document.addEventListener("click", e => {
    const a = e.target.closest("#mBarra a.on, #mPanel a.on"); if (!a) return;
    e.preventDefault(); abrirMenu(false); scrollTo({ top: 0, behavior: "smooth" });
  });
})();
