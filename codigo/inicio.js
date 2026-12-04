// Inicio: título, destacados, visión nocturna y arma tu kit.

/* título con entrada 3D por palabra */
const h1 = $("#titulo");
h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span style="animation-delay:${0.1 + i * 0.12}s">${w}&nbsp;</span>`).join("");

/* destacados: dos por categoría principal */
const destacados = ["hikvision-ds2cd2023g2-iu", "ezviz-c6", "ezviz-c8w", "hikvision-ds2de4225iw-de", "hikvision-ds2cd1327g0-luf", "ezviz-hb8", "hikvision-ds2ce56d0t-irpf", "grandstream-gds3710"].map(porId);
const rejillaDestacados = $("#destacados");
const masDestacados = $("#masDestacados");
pintarTarjetas(rejillaDestacados, destacados);
masDestacados.addEventListener("click", e => {
  const expandido = rejillaDestacados.classList.toggle("expandido");
  masDestacados.setAttribute("aria-expanded", String(expandido));
  masDestacados.textContent = expandido ? "Ver menos destacados" : "Ver más destacados";
  if (expandido && e.detail === 0) rejillaDestacados.children[4].querySelector(".ver").focus();
  if (!expandido) masDestacados.scrollIntoView({block:"nearest"});
});

/* visión nocturna: barra que se arrastra */
const noche = $("#noche");
let arrN = false;
function corte(e) { const r = noche.getBoundingClientRect(); noche.style.setProperty("--corte", Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)) + "%"); }
noche.addEventListener("pointerdown", e => { arrN = true; noche.setPointerCapture(e.pointerId); corte(e); });
noche.addEventListener("pointermove", e => arrN && corte(e));
noche.addEventListener("pointerup", () => arrN = false);

$("#numWsp").textContent = WHATSAPP.replace(/^51(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
$("#enlaceWsp").href = `https://wa.me/${WHATSAPP}`;
