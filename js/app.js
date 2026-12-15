(function () {
  "use strict";
  var C = window.CAFE;
  var TZ = "America/Havana";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = {
    es: {
      "nav.pared": "Tu café", "nav.carta": "Carta", "nav.galeria": "El local", "nav.visitanos": "Visítanos",
      "cta.reservar": "Reservar", "cta.carta": "Ver la carta", "cta.reservarMesa": "Reservar mesa",
      "pared.pregunta": "¿Cómo va tu día?", "pared.nota": "Lo dice nuestra pared, y la pared nunca se equivoca.",
      "sobre.titulo": "Café para cada momento",
      "of.cafe": "Café de la casa", "of.cafeT": "Cubano, cortadito, capuchino o frío.", "of.horno": "Recién horneado", "of.hornoT": "Croissants y dulces para acompañar.", "of.gastro": "Gastronomía", "of.gastroT": "Platos para el mediodía y la noche.", "of.horario": "Hasta medianoche", "of.horarioT": "Todos los días de 8:30 am a 12:00 am.",
      "carta.titulo": "La carta", "galeria.titulo": "El local", "pasos.titulo": "Del grano a tu mesa", anterior: "Anterior", siguiente: "Siguiente",
      "visita.titulo": "Dónde estamos", "visita.comoLlegar": "Cómo llegar", "visita.todos": "Todos los días",
      "reserva.titulo": "Reserva tu mesa",
      "reserva.texto": "Rellena los datos y se abrirá WhatsApp con el mensaje listo para enviar.",
      "reserva.nombre": "Nombre", "reserva.dia": "Día", "reserva.hora": "Hora", "reserva.personas": "Personas",
      "reserva.enviar": "Enviar por WhatsApp", "reserva.sinWa": "Escríbenos por Instagram con el día, la hora y cuántas personas vienen.", "reserva.ig": "Reservar por Instagram",
      "faq.titulo": "Preguntas frecuentes",
      "mercado.ir": "Ir al mercado", "mercado.volver": "Volver al café", "mercado.kicker": "También somos", "hero.l1": "Tu nuevo", "hero.l2": "lugar favorito.", "corner.tipo": "Café · Gastronomía", "corner.reservas": "Reservas por WhatsApp", paso: "Paso", de: "de",
      "footer.enlaces": "Enlaces", "footer.credito": "Web hecha por",
      abierto: "Abierto · hasta las ", cerrado: "Cerrado ahora", abreHoy: "Abre hoy a las ",
      precios: "Precios en ", pronto: "Muy pronto", prontoTxt: "La web del mercado está en camino. Mientras tanto, pregúntanos en el café.",
      moodsLabel: "Cómo va tu día",
      msg: function (f) { return "Hola, quiero reservar en " + C.nombre + ".\nNombre: " + f.nombre + "\nDía: " + f.dia + "\nHora: " + f.hora + "\nPersonas: " + f.personas; },
      waHola: "Hola, " + C.nombre + "!"
    },
    en: {
      "nav.pared": "Your coffee", "nav.carta": "Menu", "nav.galeria": "The place", "nav.visitanos": "Visit",
      "cta.reservar": "Book", "cta.carta": "See the menu", "cta.reservarMesa": "Book a table",
      "pared.pregunta": "How's your day going?", "pared.nota": "Our wall says so, and the wall is never wrong.",
      "sobre.titulo": "Coffee for every moment",
      "of.cafe": "House coffee", "of.cafeT": "Cuban, cortadito, cappuccino or iced.", "of.horno": "Freshly baked", "of.hornoT": "Croissants and sweets on the side.", "of.gastro": "Food", "of.gastroT": "Dishes for lunch and dinner.", "of.horario": "Until midnight", "of.horarioT": "Every day from 8:30 am to 12:00 am.",
      "carta.titulo": "The menu", "galeria.titulo": "The place", "pasos.titulo": "From bean to table", anterior: "Previous", siguiente: "Next",
      "visita.titulo": "Where we are", "visita.comoLlegar": "Get directions", "visita.todos": "Every day",
      "reserva.titulo": "Book your table",
      "reserva.texto": "Fill in the details and WhatsApp will open with the message ready to send.",
      "reserva.nombre": "Name", "reserva.dia": "Day", "reserva.hora": "Time", "reserva.personas": "Guests",
      "reserva.enviar": "Send via WhatsApp", "reserva.sinWa": "Message us on Instagram with the day, time and number of guests.", "reserva.ig": "Book on Instagram",
      "faq.titulo": "FAQ",
      "mercado.ir": "Go to the market", "mercado.volver": "Back to the café", "mercado.kicker": "We are also", "hero.l1": "Your new", "hero.l2": "favourite place.", "corner.tipo": "Coffee · Food", "corner.reservas": "Bookings via WhatsApp", paso: "Step", de: "of",
      "footer.enlaces": "Links", "footer.credito": "Website by",
      abierto: "Open · until ", cerrado: "Closed now", abreHoy: "Opens today at ",
      precios: "Prices in ", pronto: "Coming soon", prontoTxt: "The market's website is on its way. Meanwhile, ask us at the café.",
      moodsLabel: "How's your day going",
      msg: function (f) { return "Hi, I'd like to book a table at " + C.nombre + ".\nName: " + f.nombre + "\nDay: " + f.dia + "\nTime: " + f.hora + "\nGuests: " + f.personas; },
      waHola: "Hi, " + C.nombre + "!"
    }
  };

  var lang = "es";
  try { lang = localStorage.getItem("eme-lang") || "es"; } catch (e) {}
  if (!T[lang]) lang = "es";
  var tabActiva = C.carta[0] && C.carta[0].id;
  var animo = 0;

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function tr(obj) { return obj ? (obj[lang] || obj.es || "") : ""; }
  function waUrl(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }
  function replay(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }

  // Hora de Cuba
  function ahoraCuba() {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var get = function (t) { return (p.find(function (x) { return x.type === t; }) || {}).value; };
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { dia: dias[get("weekday")], min: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
  }
  function aMin(h) { var s = h.split(":"); return +s[0] * 60 + +s[1]; }
  function h12(h) { var m = aMin(h) % 1440, hh = Math.floor(m / 60), mm = m % 60; return ((hh % 12) || 12) + ":" + (mm < 10 ? "0" : "") + mm + (hh < 12 ? " am" : " pm"); }
  function franjaDe(dia) { return C.horario.find(function (h) { return h.dias.indexOf(dia) !== -1; }); }

  function renderEstado() {
    var t = T[lang], now = ahoraCuba(), f = franjaDe(now.dia), s = $("status");
    s.classList.remove("open");
    if (f && now.min >= aMin(f.abre) && now.min < aMin(f.cierra)) { s.textContent = t.abierto + h12(f.cierra); s.classList.add("open"); }
    else if (f && now.min < aMin(f.abre)) s.textContent = t.abreHoy + h12(f.abre);
    else s.textContent = t.cerrado;
  }

  function renderHorario() {
    var f = C.horario[0], b = $("big-hours");
    b.textContent = "";
    b.appendChild(el("span", "", h12(f.abre)));
    b.appendChild(el("span", "to", "– " + h12(f.cierra)));
  }

  // El juego de la pared
  function renderAnimos(animar) {
    var box = $("moods"); box.textContent = "";
    box.setAttribute("aria-label", T[lang].moodsLabel);
    C.animos.forEach(function (a, i) {
      var b = el("button", "mood", tr(a.dia));
      b.type = "button"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", i === animo ? "true" : "false");
      b.addEventListener("click", function () { animo = i; renderAnimos(true); });
      box.appendChild(b);
    });
    var a = C.animos[animo], eq = document.querySelector(".equation");
    var pon = function () { $("eq-day").textContent = tr(a.dia); $("eq-result").textContent = "= " + tr(a.cafe) + "."; };
    if (animar && !reduceMotion) { eq.classList.add("fading"); setTimeout(function () { pon(); eq.classList.remove("fading"); }, 300); }
    else pon();
  }

  // Carta: pestañas accesibles (flechas, Inicio y Fin; solo la activa entra en el orden de tabulación)
  function renderCarta() {
    var tabs = $("carta-tabs");
    tabs.textContent = "";
    tabs.setAttribute("aria-label", T[lang]["carta.titulo"]);
    C.carta.forEach(function (cat) {
      var b = el("button", "tab", tr(cat.nombre));
      b.type = "button"; b.id = "tab-" + cat.id;
      b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "carta-lista");
      b.addEventListener("click", function () { elegirTab(cat.id); });
      tabs.appendChild(b);
    });
    marcarTabs(); renderLista();
  }
  function marcarTabs() {
    [].forEach.call($("carta-tabs").children, function (b, k) {
      var on = C.carta[k].id === tabActiva;
      b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1;
    });
    $("carta-lista").setAttribute("aria-labelledby", "tab-" + tabActiva);
  }
  var tFade;
  function elegirTab(id) {
    if (tabActiva === id) return;
    tabActiva = id; marcarTabs();
    var lista = $("carta-lista");
    if (reduceMotion) return renderLista();
    lista.classList.add("fading");
    clearTimeout(tFade);
    tFade = setTimeout(function () { renderLista(); lista.classList.remove("fading"); }, 300);
  }
  $("carta-tabs").addEventListener("keydown", function (e) {
    var n = C.carta.length, i = 0, j = null;
    C.carta.forEach(function (c, k) { if (c.id === tabActiva) i = k; });
    if (e.key === "ArrowRight") j = (i + 1) % n;
    else if (e.key === "ArrowLeft") j = (i - 1 + n) % n;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j === null) return;
    e.preventDefault();
    elegirTab(C.carta[j].id); $("tab-" + C.carta[j].id).focus();
  });
  function renderLista() {
    var lista = $("carta-lista");
    lista.textContent = "";
    var cat = C.carta.find(function (c) { return c.id === tabActiva; }) || C.carta[0];
    cat.items.forEach(function (it) {
      var row = el("div", "item");
      row.appendChild(el("span", "item-name", tr(it.nombre)));
      row.appendChild(el("span", "item-dots"));
      row.appendChild(el("span", "item-price", it.precio));
      var d = tr(it.desc); if (d) row.appendChild(el("span", "item-desc", d));
      lista.appendChild(row);
    });
    $("carta-nota").textContent = T[lang].precios + C.moneda + ".";
  }

  // diferir: la imagen no recibe src hasta que el carrusel la pide (el navegador, si no, baja todas las tarjetas de golpe)
  function foto(src, alt, diferir) {
    if (src) { var i = el("img"); if (diferir) i.setAttribute("data-src", src); else i.src = src; i.alt = alt; i.loading = "lazy"; i.decoding = "async"; return i; }
    return el("div", "ph", alt);
  }

  // Preguntas frecuentes: <details> nativo (funciona con teclado y lector de pantalla sin JS extra)
  function renderPreguntas() {
    var box = $("faq"); if (!box) return;
    var abiertas = [].map.call(box.querySelectorAll("details"), function (d) { return d.open; });
    box.textContent = "";
    (C.preguntas || []).forEach(function (q, i) {
      var d = el("details", "faq-item"), s = el("summary", "faq-q", tr(q.p));
      d.open = !!abiertas[i];
      d.appendChild(s); d.appendChild(el("p", "faq-a", tr(q.r)));
      box.appendChild(d);
    });
    $("preguntas").hidden = !(C.preguntas && C.preguntas.length);
  }

  function renderMercado() {
    $("mercado-nombre").textContent = C.mercado.nombre;
    $("mercado-texto").textContent = tr(C.mercado.texto);
  }

  function renderTextos() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (t[k]) n.textContent = t[k]; });
    $("ht-1").textContent = T[lang]["hero.l1"];
    $("ht-2").textContent = T[lang]["hero.l2"];
    $("lang-toggle").textContent = lang === "es" ? "EN" : "ES";
    $("lang-toggle").setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  }

  function renderFijos() {
    $("direccion").textContent = C.direccion + ", " + C.ciudad;
    $("referencia").textContent = C.referencia;
    $("maps-link").href = C.mapsUrl;
    $("ig-link").href = C.instagram;
    $("corner-ig").href = C.instagram;
    if (C.telefono) { var tel = $("tel-link"); tel.hidden = false; tel.textContent = C.telefono; tel.href = "tel:" + C.telefono.replace(/\s/g, ""); }
    if (C.whatsapp) { var w = $("wa-float"); w.hidden = false; w.href = waUrl(T[lang].waHola); document.body.classList.add("con-wa"); }
    else { $("reserva-form").hidden = true; $("reserva-texto").hidden = true; $("reserva-sin-wa").hidden = false; $("reserva-ig").href = C.instagram; }
  }

  function render(animar) { renderTextos(); renderEstado(); renderHorario(); renderAnimos(animar); renderCarta(); renderPreguntas(); renderMercado(); renderEscenas(); if (typeof medir === "function") { medir(); } }

  // Granos de café alrededor de la taza de la portada: [x, y, tamaño px, giro, hacia dónde salen x, y] en fracciones del ancho de la taza
  (function () {
    var g = $("grounds"); if (!g) return;
    var lista = [[-.56,-.30,38,20,-.9,-.7],[-.36,-.48,26,-40,-.5,-1],[.12,-.56,30,70,.2,-1.1],[.40,-.44,44,-15,.8,-.9],[.58,-.14,24,30,1,-.3],
      [.60,.16,34,110,1.1,.4],[-.62,.08,28,-60,-1.1,.2],[-.46,.34,20,45,-.9,.8],[.46,.36,26,-80,.9,.9],[-.16,-.64,18,-25,-.3,-1.2]];
    var movil = window.matchMedia("(max-width: 900px)").matches;
    lista.forEach(function (d, k) {
      if (movil && d[1] < -.4) return; // en móvil, sin granos encima del titular
      var i = document.createElement("img");
      i.src = "assets/img/grano-" + (k % 5) + ".webp"; i.alt = ""; i.decoding = "async";
      i.style.cssText = "--x:calc(var(--w) * " + d[0] + ");--y:calc(var(--w) * " + d[1] + ");--s:" + Math.round(d[2] * (movil ? .7 : 1)) + "px;--r:" + d[3] + "deg;--dx:calc(var(--w) * " + d[4] + ");--dy:calc(var(--w) * " + d[5] + ")";
      g.appendChild(i);
    });
  })();

  // CARRUSELES laterales: las tarjetas se deslizan con el dedo (o con las flechas en el ordenador)
  var flecha = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7") + '"/></svg>'; };
  function crearCarrusel(section, items, titulo) {
    var t = T[lang];
    section.textContent = "";
    var head = el("div", "car-head"), h = el("h2", "", titulo), arrows = el("div", "car-arrows");
    var prev = el("button"), next = el("button");
    prev.type = next.type = "button"; prev.innerHTML = flecha(-1); next.innerHTML = flecha(1);
    prev.setAttribute("aria-label", t.anterior); next.setAttribute("aria-label", t.siguiente);
    arrows.appendChild(prev); arrows.appendChild(next); head.appendChild(h); head.appendChild(arrows);
    var track = el("div", "car-track"); track.tabIndex = 0; track.setAttribute("aria-label", titulo);
    var dots = el("div", "car-dots");
    var slides = items.map(function (p, i) {
      var s = el("article", "car-slide"), m = el("div", "car-media"), f = el("figure");
      f.appendChild(foto(p.img, tr(p.titulo), i > 0)); m.appendChild(f);
      if (p.render) { var r = el("img", "car-render"); if (i > 0) r.setAttribute("data-src", p.render); else r.src = p.render; r.alt = ""; r.loading = "lazy"; r.decoding = "async"; m.appendChild(r); }
      var n = el("p", "car-count", (i + 1) + "."); n.appendChild(el("small", "", t.de + " " + items.length));
      s.appendChild(m); s.appendChild(n); s.appendChild(el("h3", "", tr(p.titulo))); s.appendChild(el("p", "car-text", tr(p.texto)));
      track.appendChild(s);
      var d = el("button"); d.type = "button"; d.setAttribute("aria-label", (i + 1) + " " + t.de + " " + items.length);
      d.addEventListener("click", function () { ir(i); });
      dots.appendChild(d);
      return s;
    });
    section.appendChild(head); section.appendChild(track); section.appendChild(dots);
    var actual = -1;
    function marcar(i) {
      if (i === actual) return; actual = i;
      // Se "revelan" todas las tarjetas que están a la vista (en el ordenador caben varias a la vez)
      var tr0 = track.getBoundingClientRect();
      slides.forEach(function (s, k) {
        var r = s.getBoundingClientRect(), vis = Math.min(r.right, tr0.right) - Math.max(r.left, tr0.left);
        s.classList.toggle("on", k === i || vis > r.width * .6);
      });
      [].forEach.call(dots.children, function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
      // Carga progresiva: la tarjeta a la vista y la siguiente; las demás esperan (ahorra datos en el primer acceso)
      slides.forEach(function (s, k) {
        if (k <= i + 1) [].forEach.call(s.querySelectorAll("img[data-src]"), function (img) { img.src = img.getAttribute("data-src"); img.removeAttribute("data-src"); });
      });
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    }
    function ir(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
    }
    // La tarjeta activa es la más cercana al borde izquierdo del carril
    function calcular() {
      var x = track.scrollLeft, mejor = 0, dist = Infinity, base = slides[0].offsetLeft;
      slides.forEach(function (s, k) { var d = Math.abs(s.offsetLeft - base - x); if (d < dist) { dist = d; mejor = k; } });
      if (x + track.clientWidth >= track.scrollWidth - 4 && slides.length > 1 && track.scrollWidth > track.clientWidth + 4) mejor = slides.length - 1;
      actual = -1; marcar(mejor);
    }
    var tq = false;
    track.addEventListener("scroll", function () { if (!tq) { tq = true; requestAnimationFrame(function () { tq = false; calcular(); }); } }, { passive: true });
    prev.addEventListener("click", function () { ir(actual - 1); });
    next.addEventListener("click", function () { ir(actual + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(actual + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual - 1); }
    });
    // La animación de entrada solo cuando el carrusel aparece en pantalla
    // rootMargin: empieza a cargar la primera y la segunda tarjeta un poco antes de que el carrusel llegue a la pantalla
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { calcular(); io.disconnect(); } }, { rootMargin: "0px 0px 400px 0px" });
      io.observe(track);
    } else calcular();
    window.addEventListener("resize", calcular);
  }
  function renderEscenas() {
    var titulos = { pasos: T[lang]["pasos.titulo"], local: T[lang]["galeria.titulo"] };
    document.querySelectorAll("[data-scene]").forEach(function (sec) {
      var k = sec.getAttribute("data-scene"), items = C[k];
      if (items && items.length) crearCarrusel(sec, items, titulos[k] || "");
    });
  }


  // ===== Scroll optimizado: medidas en caché, un solo cálculo por fotograma y solo se escribe lo que cambia =====
  var heroEl = $("inicio"), heroSticky = $("hero-sticky"), heroRecorrido = 0, topbar = document.querySelector(".topbar"), ticking = false;
  var vh = window.innerHeight, oscuros = [], lastDark = null, lastPy = null;
  // Móvil: el titular siempre en 2 líneas que caben, y la taza centrada en el hueco libre entre el texto y los botones
  var heroTitle = document.querySelector(".hero-title"), heroFoot = $("hero-foot");
  function encajarPortada() {
    if (!heroTitle) return;
    heroTitle.style.fontSize = ""; heroSticky.style.removeProperty("--hw"); heroSticky.style.removeProperty("--hy");
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    var W = heroSticky.clientWidth, pad = heroTitle.offsetLeft, libre = W - pad * 2;
    var ancho = Math.max($("ht-1").offsetWidth, $("ht-2").offsetWidth);
    if (ancho > libre) heroTitle.style.fontSize = (parseFloat(getComputedStyle(heroTitle).fontSize) * libre / ancho) + "px";
    var tb = heroTitle.offsetTop + heroTitle.offsetHeight, ft = heroFoot.offsetTop, hueco = ft - tb - 36;
    var hw = Math.max(160, Math.min(W * 0.9, hueco / 0.86));
    heroSticky.style.setProperty("--hw", Math.round(hw) + "px");
    heroSticky.style.setProperty("--hy", Math.round((tb + ft) / 2) + "px");
  }
  function medir() {
    encajarPortada();
    vh = window.innerHeight;
    var y = window.scrollY;
    heroRecorrido = Math.max(0, heroEl.offsetHeight - vh);
    oscuros = [].map.call(document.querySelectorAll(".scenes-dark, .reserve, .market"), function (d) {
      var r = d.getBoundingClientRect(); return [r.top + y, r.bottom + y];
    });
  }
  function enScroll() {
    ticking = false;
    var y = window.scrollY;
    // Portada: el texto se abre, la taza va al centro y crece, los granos se dispersan
    if (!reduceMotion && heroRecorrido > 0 && y <= heroRecorrido + vh) {
      var hp = Math.min(Math.max(y / heroRecorrido, 0), 1);
      hp = Math.round(hp * 1000) / 1000;
      if (hp !== lastPy) { heroSticky.style.setProperty("--p", hp); lastPy = hp; }
    }
    // Barra de vidrio: oscura sobre secciones negras
    var yb = y + 40, dark = false;
    for (var k = 0; k < oscuros.length; k++) { if (yb >= oscuros[k][0] && yb <= oscuros[k][1]) { dark = true; break; } }
    if (dark !== lastDark) { topbar.classList.toggle("on-dark", dark); lastDark = dark; }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(enScroll); } }, { passive: true });
  var tResize;
  window.addEventListener("resize", function () { clearTimeout(tResize); tResize = setTimeout(function () { medir(); enScroll(); }, 150); });
  window.addEventListener("load", function () { medir(); enScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medir(); enScroll(); });

  // Portal al mercado: el grano se abre en círculo desde donde pulsas
  var portal = $("portal"), lastFocus = null;
  $("mercado-btn").addEventListener("click", function (e) {
    var t = T[lang];
    $("portal-title").textContent = C.mercado.url ? C.mercado.nombre : t.pronto;
    $("portal-text").textContent = C.mercado.url ? tr(C.mercado.texto) : t.prontoTxt;
    $("portal-close").hidden = !!C.mercado.url;
    lastFocus = e.currentTarget;
    portal.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { portal.classList.add("open"); }); });
    if (C.mercado.url) setTimeout(function () { window.location.href = C.mercado.url; }, reduceMotion ? 0 : 900);
    else setTimeout(function () { $("portal-close").focus(); }, 300);
  });
  function cerrarPortal() {
    portal.classList.remove("open");
    setTimeout(function () { portal.hidden = true; if (lastFocus) lastFocus.focus(); }, reduceMotion ? 0 : 900);
  }
  $("portal-close").addEventListener("click", cerrarPortal);
  portal.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarPortal(); });

  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("eme-lang", lang); } catch (e) {}
    render(false);
    if (C.whatsapp) $("wa-float").href = waUrl(T[lang].waHola);
  });

  // Reserva: no se guarda en ningún servidor, solo abre WhatsApp con el mensaje
  $("reserva-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target), f = {};
    fd.forEach(function (v, k) { f[k] = String(v).trim(); });
    window.open(waUrl(T[lang].msg(f)), "_blank", "noopener");
  });

  renderFijos();
  render(false);
  setInterval(renderEstado, 60000);
})();
