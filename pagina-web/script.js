/* ============================================================
   WellNen: script.js
   ============================================================ */

/* -------------------------------------------------------------
   1) CONFIGURACIÓN: edita aquí
   ------------------------------------------------------------- */
const CONFIG = {
  whatsapp: "573145093256", // 57 + número, sin +, espacios ni guiones
  instagram: "https://www.instagram.com/samira.bienestar/",
  sitio: "https://wellnen.vercel.app/",
};

/* Productos: nombre, textos, foto y PRECIOS (en pesos, sin puntos).
   El orden de esta lista es el orden de la repisa de la portada.
   tipo:    "suplemento" sale en las tarjetas; "cabello" tiene su propia sección en index.html
   corto:   nombre para la etiqueta de la repisa
   desc:    descripción para Google (los suplementos usan «para»)
   para:    frase de la tarjeta       detalle: puntos de «Ver detalles»
   aviso:   advertencia obligatoria   fondo: color suave de la tarjeta
   tonos:   si tiene, hay que elegir uno antes de agregar */
const PRODUCTS = [
  { id:"omega3", tipo:"suplemento", img:"omega3", w:414, fondo:"#F2E6C3", name:"Omega 3", corto:"Omega 3",
    para:"Grasas buenas para el funcionamiento normal de tu corazón, tu cerebro y tu vista.",
    detalle:[
      "Tu cuerpo casi no hace omega 3: te llega con lo que comes, como salmón, sardina, atún, chía o nueces.",
      "Si en tu semana casi no hay de eso, te ayuda a complementar tu alimentación.",
    ], price:69000, oldPrice:80000 },
  { id:"magnesio-potasio", tipo:"suplemento", img:"magnesio-potasio", w:452, fondo:"#D8E3EE", name:"Magnesio y Potasio 5 en 1", corto:"Magnesio y Potasio",
    para:"Ayuda al funcionamiento normal de tus músculos y tus nervios.",
    detalle:[
      "Tres formas de magnesio: citrato, glicinato y cloruro.",
      "Dos formas de potasio: citrato y cloruro.",
      "Tu cuerpo usa magnesio en más de 300 procesos, todos los días.",
    ], aviso:"¿Enfermedad renal o tomas medicamentos? Consulta antes de consumir potasio.", price:69000, oldPrice:80000 },
  { id:"calcio-d3", tipo:"suplemento", img:"calcio-d3", w:455, fondo:"#CFE0EA", name:"Calcio y vitamina D3", corto:"Calcio y D3",
    para:"Calcio para tus huesos y dientes, con la vitamina que ayuda a absorberlo.",
    detalle:[
      "El calcio forma parte de tus huesos y dientes.",
      "La vitamina D3 ayuda a tu cuerpo a absorber el calcio.",
      "Súmale movimiento y comida variada.",
    ], price:69000, oldPrice:80000 },
  { id:"cubre-canas", tipo:"cabello", img:"cubre-canas", w:253, img2:"cubre-canas-120", name:"Kit cubre canas Secreto de Ángeles", corto:"Kit cubre canas",
    desc:"Shampoo cubre canas y un frasco de 120 ml de regalo, en 4 tonos.",
    tonos:[["negro","Negro"],["castano-oscuro","Castaño oscuro"],["castano-claro","Castaño claro"],["rubio","Rubio"]], price:69900 },
  { id:"dcapilar", tipo:"cabello", img:"dcapilar", w:253, name:"Shampoo D'Capilar 500 ml", corto:"Shampoo D'Capilar",
    desc:"Shampoo de 500 ml con cebolla, romero y biotina, sin sal ni parabenos.", price:59900 },
  { id:"resveratrol", tipo:"suplemento", img:"resveratrol", w:436, fondo:"#E4D8EC", name:"Resveratrol 1000 mg", corto:"Resveratrol",
    para:"Con extracto de uva y vino tinto, colágeno y vitamina C.",
    detalle:[
      "El resveratrol es un compuesto natural de la uva.",
      "La vitamina C ayuda a la formación normal del colágeno.",
    ], price:69000, oldPrice:80000 },
  { id:"nad", tipo:"suplemento", img:"nad-resveratrol", w:433, fondo:"#DDCEAE", name:"NAD+ y Resveratrol", corto:"NAD+ y Resveratrol",
    para:"Con vitamina B3, que ayuda a tu cuerpo a obtener energía de los alimentos.",
    detalle:[
      "1500 mg por porción de 2 unidades.",
      "Combina vitamina B3 y resveratrol, un compuesto natural de la uva.",
    ], price:69000, oldPrice:80000 },
];

/* -------------------------------------------------------------
   2) Utilidades
   ------------------------------------------------------------- */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const fmt = (n) => "$" + Number(n).toLocaleString("es-CO");
const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const DIR = "assets/products/";
/* foto pequeña en pantallas normales, grande en pantallas de alta resolución */
const foto = (img, w, alt = "", extra = "") => `<img src="${DIR}${img}-s.webp" srcset="${DIR}${img}-s.webp 1x, ${DIR}${img}.webp 2x" alt="${alt}" width="${w}" height="820" decoding="async" ${extra}/>`;
const icono = (id) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const setWa = (a, msg) => { a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener noreferrer"; };

/* -------------------------------------------------------------
   3) Repisa, tarjetas y tonos
   ------------------------------------------------------------- */
$("#shelfRow").innerHTML = PRODUCTS.map(p => `
  <li class="shelf__item shelf__item--${p.tipo}">
    <a href="#${p.tipo === "suplemento" ? "p-" + p.id : p.id}">
      <span class="shelf__bottles">${foto(p.img, p.w)}${p.img2 ? foto(p.img2, 239) : ""}</span>
      <span class="shelf__tag"><span>${p.corto}</span><strong>${fmt(p.price)}</strong></span>
    </a>
  </li>`).join("");

$("#suppGrid").innerHTML = PRODUCTS.filter(p => p.tipo === "suplemento").map(p => `
  <article class="card" id="p-${p.id}" data-id="${p.id}">
    <div class="card__img">${foto(p.img, p.w, `Frasco de ${p.name}`, 'loading="lazy"')}</div>
    <div class="card__body">
      <h3 class="card__name">${p.name}</h3>
      <p class="card__para">${p.para}</p>
      ${p.aviso ? `<p class="card__aviso">${p.aviso}</p>` : ""}
      <p class="card__price"><strong>${fmt(p.price)}</strong>${p.oldPrice ? ` <s><span class="sr">Antes </span>${fmt(p.oldPrice)}</s>` : ""}</p>
      <div class="card__ctas">
        <button class="btn btn--primary" type="button" data-add="${p.id}" aria-label="Agregar ${p.name} al pedido"><span>Agregar</span></button>
        <button class="link" type="button" data-sheet="${p.id}" aria-label="Ver detalles de ${p.name}">Ver detalles</button>
      </div>
    </div>
  </article>`).join("");

$("#toneRow").innerHTML = byId["cubre-canas"].tonos.map(([id, name]) => `
  <label class="tone">
    <input type="radio" name="tono" value="${id}" />
    <span class="tone__hair"><img src="${DIR}tono-${id}.webp" alt="" width="262" height="838" loading="lazy" decoding="async" /></span>
    <span class="tone__name">${name}</span>
  </label>`).join("");

/* la política de seguridad (vercel.json) no permite style="…" en el HTML: los colores se ponen desde aquí */
$$(".shelf__item").forEach((el, i) => el.style.setProperty("--i", i));
$$(".card").forEach(el => el.style.setProperty("--fondo", byId[el.dataset.id].fondo));

/* precios escritos en index.html: salen siempre de la lista de arriba */
$$("[data-precio]").forEach(el => el.textContent = fmt(byId[el.dataset.precio].price));
$$("[data-antes]").forEach(el => el.textContent = fmt(byId[el.dataset.antes].oldPrice));

/* en celular la repisa se desliza: arranca mostrando los productos del centro */
(function centerShelf(){
  const s = $("#shelf"), k = $(".shelf__item--cabello");
  if(s.scrollWidth > s.clientWidth) s.scrollLeft = k.offsetLeft - (s.clientWidth - k.offsetWidth) / 2;
  else s.removeAttribute("tabindex");
})();

/* -------------------------------------------------------------
   4) Enlaces de WhatsApp e Instagram
   ------------------------------------------------------------- */
$$("[data-wa]").forEach(a => setWa(a, a.dataset.wa));
$("#igLink").href = CONFIG.instagram;
$("#year").textContent = new Date().getFullYear();

/* datos de la tienda para Google: nombre, contacto, productos y precios */
(function datosGoogle(){
  const s = document.createElement("script"), abs = (r) => CONFIG.sitio + r;
  s.type = "application/ld+json";
  s.textContent = JSON.stringify({ "@context":"https://schema.org", "@graph":[
    { "@type":"OnlineStore", name:"WellNen", url:CONFIG.sitio, logo:abs("assets/brand/favicon.png"),
      contactPoint:{ "@type":"ContactPoint", telephone:"+" + CONFIG.whatsapp, contactType:"customer service", areaServed:"CO", availableLanguage:"es" } },
    ...PRODUCTS.map(p => ({ "@type":"Product", name:p.name, description:p.desc || p.para, image:abs(`${DIR}${p.img}.webp`),
      offers:{ "@type":"Offer", price:p.price, priceCurrency:"COP", url:abs(`#${p.tipo === "suplemento" ? "p-" + p.id : p.id}`) } })),
  ] });
  document.head.append(s);
})();

/* -------------------------------------------------------------
   5) Encabezado y menú del celular
   ------------------------------------------------------------- */
const header = $("#header"), nav = $("#nav"), burger = $("#burger");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive:true });
onScroll();

/* el botón flotante de WhatsApp aparece después de la portada, que ya tiene el suyo */
new IntersectionObserver(([e]) => document.body.classList.toggle("in-hero", e.isIntersecting), { rootMargin:"-120px 0px 0px" }).observe($(".hero"));

function setMenu(open){
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  document.body.classList.toggle("menu-open", open);
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("#nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if(e.key === "Escape" && nav.classList.contains("is-open")){ setMenu(false); burger.focus(); } });
matchMedia("(min-width: 1001px)").addEventListener("change", e => { if(e.matches) setMenu(false); });

/* -------------------------------------------------------------
   6) Tono del kit
   ------------------------------------------------------------- */
const tones = $("#tones"), toneStatus = $("#toneStatus");
const toneName = (p, id) => p.tonos?.find(t => t[0] === id)?.[1];
const toneNow = () => $("input[name=tono]:checked")?.value;
tones.addEventListener("change", () => {
  const n = toneName(byId["cubre-canas"], toneNow());
  tones.classList.remove("is-missing");
  toneStatus.classList.remove("is-error");
  toneStatus.textContent = `Tono elegido: ${n}`;
  setWa($("#kitWa"), `Hola WellNen, quiero pedir el kit cubre canas Secreto de Ángeles en tono ${n.toLowerCase()}. Mi ciudad es: `);
});
function askTone(){
  tones.classList.remove("is-missing"); void tones.offsetWidth; tones.classList.add("is-missing");
  toneStatus.classList.add("is-error");
  toneStatus.textContent = "Elige tu tono para agregar el kit.";
  const r = tones.getBoundingClientRect();
  if(r.top < 80 || r.bottom > innerHeight) tones.scrollIntoView({ block:"center" });
  $("input[name=tono]").focus({ preventScroll:true });
}

/* -------------------------------------------------------------
   7) Detalle de un suplemento
   ------------------------------------------------------------- */
const sheet = $("#sheet");
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sheet]"); if(!b) return;
  const p = byId[b.dataset.sheet];
  $("#sheetIn").innerHTML = `
    <button class="icon-btn sheet__close" type="button" data-close aria-label="Cerrar detalles">${icono("x")}</button>
    <div class="sheet__img"><img src="${DIR}${p.img}.webp" alt="Frasco de ${p.name}" width="${p.w}" height="820" /></div>
    <div class="sheet__body">
      <h2 class="sheet__name" id="sheetName">${p.name}</h2>
      <p class="sheet__para">${p.para}</p>
      <ul class="sheet__list">${p.detalle.map(d => `<li>${icono("check")}<span>${d}</span></li>`).join("")}</ul>
      <p class="sheet__aviso">${p.aviso ? p.aviso + " " : ""}Este producto no es un medicamento.</p>
      <p class="price"><strong>${fmt(p.price)}</strong> <span>${p.oldPrice ? `<s>Antes ${fmt(p.oldPrice)}</s><br />` : ""}envío gratis</span></p>
      <div class="buy__ctas">
        <button class="btn btn--primary" type="button" data-add="${p.id}"><span>Agregar al pedido</span></button>
        <a class="btn btn--line" href="${waLink(`Hola WellNen, quiero pedir ${p.name} (${fmt(p.price)}). Mi ciudad es: `)}" target="_blank" rel="noopener noreferrer">${icono("wa")} Pedir por WhatsApp</a>
      </div>
    </div>`;
  $(".sheet__img", sheet).style.setProperty("--fondo", p.fondo);
  sheet.showModal();
  sheet.scrollTop = 0;
});
sheet.addEventListener("click", e => { if(e.target === sheet || e.target.closest("[data-close]")) sheet.close(); });

/* -------------------------------------------------------------
   8) Pedido: arma el mensaje de WhatsApp
   ------------------------------------------------------------- */
(function cartModule(){
  const KEY = "wellnen_cart", MAX = 50; // máximo de unidades por producto
  const btn = $("#cartBtn"), count = $("#cartCount"), root = $("#cart"), closeBtn = $("#cartClose"),
        itemsEl = $("#cartItems"), emptyEl = $("#cartEmpty"), footEl = $("#cartFoot"), totalEl = $("#cartTotal"),
        checkout = $("#cartCheckout"), bar = $("#orderBar"), toastEl = $("#toast");
  const detras = [$(".topbar"), header, $("main"), $(".footer"), $(".wa-float"), bar];

  /* cada línea: { id, tono, qty }. El mismo kit en dos tonos son dos líneas. */
  const keyOf = (it) => it.id + (it.tono ? "|" + it.tono : "");
  // lo guardado en el navegador puede venir dañado o alterado: solo pasa lo que existe en PRODUCTS
  const valid = (it) => it && Object.hasOwn(byId, it.id) && (!byId[it.id].tonos || toneName(byId[it.id], it.tono));
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch(e) {}
  cart = (Array.isArray(cart) ? cart : []).filter(valid).map(it => ({ id:it.id, tono:byId[it.id].tonos ? it.tono : undefined, qty:Math.min(MAX, Math.max(1, it.qty | 0)) }));

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch(e) {} };
  const totalQty = (c = cart) => c.reduce((s, it) => s + it.qty, 0);
  const totalCOP = (c = cart) => c.reduce((s, it) => s + byId[it.id].price * it.qty, 0);
  const nameOf = (it) => byId[it.id].name + (it.tono ? `, tono ${toneName(byId[it.id], it.tono).toLowerCase()}` : "");
  const plural = (q) => `${q} ${q === 1 ? "producto" : "productos"}`;

  function buildMessage(c = cart){
    const lines = c.map(it => `• ${it.qty} x ${nameOf(it)}: ${fmt(byId[it.id].price * it.qty)}`).join("\n");
    return `Hola WellNen, quiero hacer este pedido:\n\n${lines}\n\n*Total: ${fmt(totalCOP(c))}*\nEnvío gratis y pago contra entrega\n\nNombre:\nCiudad:\nDirección:`;
  }

  function render(bump){
    emptyEl.hidden = cart.length > 0;
    footEl.hidden = !cart.length;
    itemsEl.innerHTML = cart.map(it => {
      const p = byId[it.id], n = nameOf(it);
      return `<div class="cart__row" data-key="${keyOf(it)}">
        <div class="cart__thumb"><img src="${DIR}${p.img}-s.webp" alt="" width="${p.w}" height="820" /></div>
        <p class="cart__name">${p.name}${it.tono ? `<span class="cart__unit">Tono ${toneName(p, it.tono).toLowerCase()}</span>` : ""}<span class="cart__unit">${fmt(p.price)} cada uno</span></p>
        <button class="cart__del" type="button" data-act="del" aria-label="Quitar ${n}">Quitar</button>
        <div class="cart__qty">
          <button class="cart__qbtn" type="button" data-act="dec" aria-label="Quitar uno de ${n}">−</button>
          <span class="cart__qn"><span class="sr">Cantidad: </span>${it.qty}</span>
          <button class="cart__qbtn" type="button" data-act="inc" aria-label="Agregar uno de ${n}">+</button>
        </div>
        <span class="cart__sub">${fmt(p.price * it.qty)}</span>
      </div>`;
    }).join("");

    const q = totalQty();
    totalEl.textContent = fmt(totalCOP());
    checkout.href = waLink(buildMessage());
    count.textContent = q;
    count.classList.toggle("is-on", q > 0);
    btn.setAttribute("aria-label", q ? `Ver tu pedido (${plural(q)})` : "Ver tu pedido");
    bar.hidden = !q;
    document.body.classList.toggle("has-order", q > 0);
    $("#orderBarQty").textContent = plural(q);
    $("#orderBarTotal").textContent = fmt(totalCOP());
    if(bump) [btn, bar].forEach(el => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });

    // el chat de «Pides en tres pasos» muestra el pedido real, o un ejemplo si está vacío
    $("#chatCap").textContent = q ? "Así nos va a llegar tu pedido" : "Así nos llega un pedido";
    $("#chatMsg").textContent = buildMessage(q ? cart : [{ id:"omega3", qty:1 }, { id:"cubre-canas", tono:"castano-oscuro", qty:1 }]).replaceAll("*", "");
    save();
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]"); if(!b) return;
    const p = byId[b.dataset.add], tono = p.tonos ? toneNow() : undefined;
    if(p.tonos && !tono) return askTone();
    const it = { id:p.id, tono, qty:1 }, ex = cart.find(c => keyOf(c) === keyOf(it));
    if(ex) ex.qty = Math.min(MAX, ex.qty + 1); else cart.push(it);
    render(true);
    const label = b.querySelector("span");
    label.dataset.t ||= label.textContent;
    label.textContent = "Agregado"; b.classList.add("is-done");
    clearTimeout(b._t);
    b._t = setTimeout(() => { label.textContent = label.dataset.t; b.classList.remove("is-done"); }, 1600);
    if(sheet.open) sheet.close();
    toast(`${nameOf(it)}: agregado`);
  });

  itemsEl.addEventListener("click", e => {
    const act = e.target.closest("[data-act]")?.dataset.act; if(!act) return;
    const key = e.target.closest(".cart__row").dataset.key, it = cart.find(c => keyOf(c) === key); if(!it) return;
    if(act === "inc") it.qty = Math.min(MAX, it.qty + 1); else if(act === "dec") it.qty--;
    if(act === "del" || it.qty <= 0) cart = cart.filter(c => c !== it);
    render();
    // el listado se vuelve a dibujar: se devuelve el foco al mismo botón
    const row = $$(".cart__row", itemsEl).find(r => r.dataset.key === key);
    (row ? $(`[data-act=${act}]`, row) : closeBtn).focus();
  });

  let lastFocus = null;
  function open(){
    lastFocus = document.activeElement;
    toastEl.classList.remove("is-on");
    root.classList.add("is-open"); root.setAttribute("aria-hidden", "false");
    document.body.classList.add("cart-open");
    detras.forEach(el => el.inert = true);
    setTimeout(() => closeBtn.focus(), 60);
  }
  function close(){
    if(!root.classList.contains("is-open")) return;
    root.classList.remove("is-open"); root.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cart-open");
    detras.forEach(el => el.inert = false);
    lastFocus?.focus?.({ preventScroll:true });
  }
  btn.addEventListener("click", open);
  bar.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  $("#cartOverlay").addEventListener("click", close);
  $("#cartBrowse").addEventListener("click", close);
  addEventListener("keydown", e => { if(e.key === "Escape") close(); });
  checkout.addEventListener("click", () => setTimeout(close, 400));

  function toast(msg){
    const t = document.createElement("span"), b = document.createElement("button");
    t.textContent = msg; b.type = "button"; b.textContent = "Ver pedido";
    b.addEventListener("click", open);
    toastEl.replaceChildren(t, b);
    toastEl.classList.add("is-on");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("is-on"), 3600);
  }

  render();
})();
