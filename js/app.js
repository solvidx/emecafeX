(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var C = window.CAFE;
  var TZ = "America/Havana";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esEscritorio = function () { return false; }; // el ordenador muestra el diseño del móvil

  var T = {
    es: {
      "nav.pared": "Tu día", "nav.prepara": "Prepáralo", "nav.carta": "Carta", "nav.galeria": "El local", "nav.visitanos": "Visítanos",
      "cta.reservar": "Reservar", "cta.carta": "Ver la carta", "cta.reservarMesa": "Reservar mesa",
      "seq.kicker": "Un día en EME", "seq.titulo": "De la primera taza a la última mesa",
      "carta.kicker": "Hecho al momento", "carta.titulo": "La carta",
      "pared.kicker": "La pared nunca se equivoca", "pared.pregunta": "¿Cómo va tu día?", "pared.cafe": "Café.",
      "visita.kicker": "Te esperamos", "visita.titulo": "Ven a vernos", "visita.comoLlegar": "Cómo llegar", "visita.todos": "Todos los días",
      "reserva.titulo": "Reserva tu mesa",
      "reserva.texto": "Rellena los datos y se abrirá WhatsApp con el mensaje listo para enviar.",
      "reserva.nombre": "Nombre", "reserva.dia": "Día", "reserva.hora": "Hora", "reserva.personas": "Personas",
      "reserva.enviar": "Enviar por WhatsApp", "reserva.sinWa": "Escríbenos por Instagram con el día, la hora y cuántas personas vienen.", "reserva.ig": "Reservar por Instagram",
      "mercado.ir": "Ir al mercado", "mercado.volver": "Volver al café", "mercado.kicker": "También somos",
      "footer.enlaces": "Enlaces", "footer.credito": "Web hecha por", "band.l1": "La cocina no cierra", "band.l2": "hasta medianoche.", "band.texto": "Hamburguesa con papas, sándwich cubano o algo para compartir, a la hora que te apetezca.",
      anterior: "Anterior", siguiente: "Siguiente", de: "de", abrimos: "Abrimos", cerramos: "Cerramos",
      hero1: "Tu nuevo", hero2: "lugar favorito.",
      abierto: "Abierto ahora · hasta las ", cerrado: "Cerrado ahora · abrimos a las ", abreHoy: "Abre hoy a las ",
      todosDias: "Todos los días", teToca: "Hoy te toca ",
      precios: "Precios en ", pronto: "Muy pronto", prontoTxt: "La web del mercado está en camino. Mientras tanto, pregúntanos en el café.",
      mercadoGen: "un mercado.", mercadoGenTxt: "Del mismo equipo, muy pronto. Lo que te gusta aquí, para llevártelo a casa.",
      moodsLabel: "Cómo va tu día",
      vacio: "El vaso está vacío.", vacioTxt: "Empieza con un espresso o elige un café de la carta.", esUn: "Es un ", casi: "Casi…",
      anade: "Añade ", tendras: " y tendrás un ", tuya: "Receta propia.", conIng: "Con ", y: "y", anadirIng: "Añadir ", prepararla: "Prepáralo", prepTu: "Prepáralo tú",
      pedirMsg: "Hola, quiero pedir: ",
      msg: function (f) { return "Hola, quiero reservar en " + C.nombre + ".\nNombre: " + f.nombre + "\nDía: " + f.dia + "\nHora: " + f.hora + "\nPersonas: " + f.personas; },
      waHola: "Hola, " + C.nombre + "!"
    },
    en: {
      "nav.pared": "Your day", "nav.prepara": "Make it", "nav.carta": "Menu", "nav.galeria": "The place", "nav.visitanos": "Visit",
      "cta.reservar": "Book", "cta.carta": "See the menu", "cta.reservarMesa": "Book a table",
      "seq.kicker": "A day at EME", "seq.titulo": "From the first cup to the last table",
      "carta.kicker": "Made to order", "carta.titulo": "The menu",
      "pared.kicker": "The wall is never wrong", "pared.pregunta": "How's your day going?", "pared.cafe": "Coffee.",
      "visita.kicker": "See you soon", "visita.titulo": "Come and see us", "visita.comoLlegar": "Get directions", "visita.todos": "Every day",
      "reserva.titulo": "Book your table",
      "reserva.texto": "Fill in the details and WhatsApp will open with the message ready to send.",
      "reserva.nombre": "Name", "reserva.dia": "Day", "reserva.hora": "Time", "reserva.personas": "Guests",
      "reserva.enviar": "Send via WhatsApp", "reserva.sinWa": "Message us on Instagram with the day, time and number of guests.", "reserva.ig": "Book on Instagram",
      "mercado.ir": "Go to the market", "mercado.volver": "Back to the café", "mercado.kicker": "We are also",
      "footer.enlaces": "Links", "footer.credito": "Website by", "band.l1": "The kitchen stays open", "band.l2": "until midnight.", "band.texto": "A burger with fries, a Cuban sandwich or something to share, whenever you feel like it.",
      anterior: "Previous", siguiente: "Next", de: "of", abrimos: "We open", cerramos: "We close",
      hero1: "Your new", hero2: "favourite place.",
      abierto: "Open now · until ", cerrado: "Closed now · we open at ", abreHoy: "Opens today at ",
      todosDias: "Every day", teToca: "Today you get ",
      precios: "Prices in ", pronto: "Coming soon", prontoTxt: "The market's website is on its way. Meanwhile, ask us at the café.",
      mercadoGen: "a market.", mercadoGenTxt: "Same team, coming soon. What you love here, to take home.",
      moodsLabel: "How's your day going",
      vacio: "The glass is empty.", vacioTxt: "Start with an espresso or pick a coffee from the menu.", esUn: "It's a ", casi: "Almost…",
      anade: "Add ", tendras: " and you'll have a ", tuya: "Your own recipe.", conIng: "With ", y: "and", anadirIng: "Add ", prepararla: "Make it", prepTu: "Make it yourself",
      pedirMsg: "Hi, I'd like to order: ",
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
  // Modo presentación: un dato que aún es [MARCADOR] no se enseña (sigue en data/cafe.js para rellenarlo)
  function pendiente(s) { return !s || /\[[^\]]*\]/.test(String(s)); }

  // ===== Hora de Cuba =====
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
    var t = T[lang], now = ahoraCuba(), f = franjaDe(now.dia), txt, open = false;
    if (f && now.min >= aMin(f.abre) && now.min < aMin(f.cierra)) { txt = t.abierto + h12(f.cierra); open = true; }
    else if (f && now.min < aMin(f.abre)) txt = t.abreHoy + h12(f.abre);
    else txt = t.cerrado + h12((franjaDe((now.dia + 1) % 7) || C.horario[0]).abre);
    $("status").textContent = txt;
    $("status").parentNode.classList.toggle("open", open);
  }

  function renderHorario() {
    var f = C.horario[0], b = $("big-hours");
    b.textContent = "";
    b.appendChild(el("span", "", h12(f.abre)));
    b.appendChild(el("span", "to", "– " + h12(f.cierra)));
  }

  // ===== Recorrido =====
  var seq = $("recorrido"), seqTrack = $("seq-track"), seqCards = [], seqPin = false, seqTop = 0, seqDist = 0;
  function renderRecorrido() {
    seqTrack.textContent = ""; seqTrack.setAttribute("aria-label", T[lang]["seq.titulo"]);
    var t = T[lang], items = C.recorrido || [];
    seqCards = items.map(function (p, i) {
      var c = el("article", "seq-card"), f = el("figure", "seq-fig"), img = el("img");
      img.alt = tr(p.titulo); img.decoding = "async"; img.loading = "lazy";
      img.setAttribute("data-src", p.img);
      f.appendChild(img);
      if (p.hora) f.appendChild(el("span", "seq-tag", (i === 0 ? t.abrimos : t.cerramos) + " · " + p.hora));
      c.appendChild(f);
      c.appendChild(el("span", "seq-num", (i < 9 ? "0" : "") + (i + 1) + " / " + (items.length < 10 ? "0" : "") + items.length));
      c.appendChild(el("h3", "", tr(p.titulo)));
      c.appendChild(el("p", "", tr(p.texto)));
      seqTrack.appendChild(c);
      return c;
    });
    // Las fotos solo se piden cuando el recorrido está cerca de la pantalla
    // (o en cuanto la persona empieza a bajar), no al abrir la página
    if (!("IntersectionObserver" in window)) { seqMarcar(0); return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { seqMarcar(0); io.disconnect(); }
    });
    io.observe(seq);
    window.addEventListener("scroll", function () { seqMarcar(0); }, { passive: true, once: true });
  }
  function seqMarcar(i) {
    seqCards.forEach(function (c, k) {
      if (k <= i + 1 || c.getBoundingClientRect().left < window.innerWidth) { var im = c.querySelector("img[data-src]"); if (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); } }
      if (k <= i) c.classList.add("on");
    });
  }
  function seqMedir() {
    seqPin = esEscritorio() && !reduceMotion && seqCards.length > 1;
    seq.classList.toggle("pin", seqPin);
    seqTrack.style.removeProperty("--sx");
    if (!seqPin) { seq.style.removeProperty("--seq-h"); return; }
    var vw = document.documentElement.clientWidth;
    seqDist = Math.max(0, seqTrack.scrollWidth - vw);
    seq.style.setProperty("--seq-h", (window.innerHeight + seqDist) + "px");
    seqTop = seq.getBoundingClientRect().top + window.scrollY;
  }
  function seqDeriva() {
    if (reduceMotion) return;
    var vw = document.documentElement.clientWidth;
    seqCards.forEach(function (c) {
      var r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - vw / 2) / vw;
      var im = c.querySelector("img"); if (im) im.style.setProperty("--fx", (Math.max(-1, Math.min(1, d)) * -9).toFixed(2) + "%");
    });
  }
  function seqScroll(y) {
    if (!seqPin) return;
    var p = Math.min(Math.max((y - seqTop) / (seqDist || 1), 0), 1);
    seqTrack.style.setProperty("--sx", (-p * seqDist).toFixed(1) + "px");
    seq.style.setProperty("--sp", Math.max(.1, p));
    seqMarcar(Math.round(p * (seqCards.length - 1)));
    seqDeriva();
  }
  // Con ratón: arrastrar el carrusel como en el móvil
  (function () {
    var x0 = 0, s0 = 0, abajo = false, movido = false;
    seqTrack.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      abajo = true; movido = false; x0 = e.clientX; s0 = seqTrack.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!abajo) return;
      var dx = e.clientX - x0;
      if (!movido && Math.abs(dx) > 4) { movido = true; seqTrack.classList.add("arrastrando"); }
      if (movido) { seqTrack.scrollLeft = s0 - dx; e.preventDefault(); }
    });
    window.addEventListener("pointerup", function () {
      if (!abajo) return; abajo = false;
      if (!movido) return;
      var card = seqTrack.children[0], paso = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(seqTrack).columnGap || 0) : 0;
      var destino = paso ? Math.round(seqTrack.scrollLeft / paso) * paso : seqTrack.scrollLeft;
      seqTrack.scrollTo({ left: destino, behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(function () { seqTrack.classList.remove("arrastrando"); }, 450);
    });
    seqTrack.addEventListener("dragstart", function (e) { e.preventDefault(); });
  })();

  seqTrack.addEventListener("scroll", function () {
    if (seqPin) return;
    var max = seqTrack.scrollWidth - seqTrack.clientWidth, p = max > 0 ? seqTrack.scrollLeft / max : 0;
    seq.style.setProperty("--sp", Math.max(.1, p));
    seqMarcar(Math.round(p * (seqCards.length - 1)));
    seqDeriva();
  }, { passive: true });

  // ===== Carta: pestañas accesibles + foto que cambia con la categoría =====
  function renderCarta() {
    var tabs = $("carta-tabs"), foto = $("menu-photo");
    tabs.textContent = ""; foto.textContent = "";
    tabs.setAttribute("aria-label", T[lang]["carta.titulo"]);
    C.carta.forEach(function (cat) {
      var b = el("button", "tab", tr(cat.nombre));
      b.type = "button"; b.id = "tab-" + cat.id;
      b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "carta-lista");
      b.addEventListener("click", function () { elegirTab(cat.id); });
      tabs.appendChild(b);
      if (cat.foto) { var im = el("img"); im.alt = ""; im.decoding = "async"; im.setAttribute("data-src", cat.foto); if (cat.fotoPos) im.style.objectPosition = cat.fotoPos; im.setAttribute("data-cat", cat.id); foto.appendChild(im); }
    });
    marcarTabs(); renderLista();
  }
  var fotosCarta = false;
  function cargarFotoCarta() {
    if (!fotosCarta) return;
    [].forEach.call($("menu-photo").children, function (im) {
      var on = im.getAttribute("data-cat") === tabActiva;
      if (on && im.getAttribute("data-src")) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); }
      im.classList.toggle("on", on);
    });
  }
  function marcarTabs() {
    [].forEach.call($("carta-tabs").children, function (b, k) {
      var on = C.carta[k].id === tabActiva;
      b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1;
    });
    $("carta-lista").setAttribute("aria-labelledby", "tab-" + tabActiva);
    cargarFotoCarta();
  }
  var tFade;
  function elegirTab(id) {
    if (tabActiva === id) return;
    tabActiva = id; marcarTabs();
    var lista = $("carta-lista");
    if (reduceMotion) return renderLista();
    lista.classList.add("fading"); lista.classList.add("entra");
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
    var lista = $("carta-lista"), conPrecio = false;
    lista.textContent = "";
    var cat = C.carta.find(function (c) { return c.id === tabActiva; }) || C.carta[0];
    cat.items.forEach(function (it) {
      var row = el("div", "item"), hay = !pendiente(it.precio);
      row.appendChild(el("span", "item-name", tr(it.nombre)));
      if (hay) { conPrecio = true; row.appendChild(el("span", "item-dots")); row.appendChild(el("span", "item-price", it.precio)); }
      else row.classList.add("sin-precio");
      var d = tr(it.desc); if (d) row.appendChild(el("span", "item-desc", d));
      row.style.setProperty("--i", lista.children.length); lista.appendChild(row);
    });
    $("carta-nota").textContent = conPrecio ? T[lang].precios + C.moneda + "." : "";
  }

  // ===== La pared: el juego =====
  function renderAnimos(animar) {
    var box = $("moods"); box.textContent = "";
    box.setAttribute("aria-label", T[lang].moodsLabel);
    C.animos.forEach(function (a, i) {
      var b = el("button", "mood", tr(a.dia));
      b.type = "button"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", i === animo ? "true" : "false");
      b.addEventListener("click", function () { if (animo === i) return; animo = i; renderAnimos(true); });
      box.appendChild(b);
    });
    var a = C.animos[animo], eq = document.querySelector(".equation");
    var pon = function () {
      $("eq-day").textContent = (lang === "es" ? "¿" : "") + tr(a.dia) + "?";
      $("eq-result").textContent = T[lang].teToca + tr(a.cafe) + ".";
    };
    if (animar && !reduceMotion) { eq.classList.add("fading"); setTimeout(function () { pon(); eq.classList.remove("fading"); }, 300); }
    else pon();
  }

  function renderMercado() {
    // El nombre es el logo (EME mercado); aquí solo cambia el texto
    $("mercado-texto").textContent = tr(C.mercado.texto);
    $("mercado-btn").hidden = false;
  }

  function renderTextos() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (t[k]) n.textContent = t[k]; });
    $("ht-1").textContent = t.hero1;
    $("ht-2").textContent = t.hero2;
    $("lang-toggle").textContent = lang === "es" ? "EN" : "ES";
    $("lang-toggle").setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  }

  function renderFijos() {
    var dir = pendiente(C.direccion) ? "" : C.direccion + (pendiente(C.ciudad) ? "" : ", " + C.ciudad);
    $("direccion").textContent = dir; $("direccion").hidden = !dir;
    $("referencia").textContent = C.referencia; $("referencia").hidden = pendiente(C.referencia);
    $("maps-link").href = C.mapsUrl;
    $("ig-link").href = C.instagram; $("ig-visit").href = C.instagram;
    if (C.telefono) { var tel = $("tel-link"); tel.hidden = false; tel.textContent = C.telefono; tel.href = "tel:" + C.telefono.replace(/\s/g, ""); }
    if (C.whatsapp) { var w = $("wa-float"); w.hidden = false; w.href = waUrl(T[lang].waHola); }
    else { $("reserva-form").hidden = true; $("reserva-texto").hidden = true; $("reserva-sin-wa").hidden = false; $("reserva-ig").href = C.instagram; }
  }

  function render(animar) {
    renderTextos(); renderEstado(); renderHorario();
    renderRecorrido(); renderAnimos(animar); renderCarta(); renderMercado();
    marcarReveal(); medir(); enScroll();
  }

  // ===== Aparición suave al bajar =====
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function marcarReveal() {
    var sel = ".seq-head, .menu-body > h2, .tabs, .band-copy > p, .wall-inner > *, .visit-main > *, .visit-hours > *, .reserve-inner > *, .market > *, .footer-top > *";
    document.querySelectorAll(sel).forEach(function (n, i) {
      if (n.hasAttribute("data-reveal")) return;
      n.setAttribute("data-reveal", "");
      var hermano = n.previousElementSibling && n.previousElementSibling.hasAttribute("data-reveal");
      if (hermano) n.style.setProperty("--d", Math.min(.08 * (Array.prototype.indexOf.call(n.parentNode.children, n)), .4) + "s");
      if (io) io.observe(n); else n.classList.add("is-in");
    });
    // Efectos propios (no el fundido general): cortina en la foto de la carta, titular que sube por líneas en la franja
    document.querySelectorAll(".band, .big-hours, .market-title, .seq-head").forEach(function (n) {
      if (n.hasAttribute("data-anim")) return;
      n.setAttribute("data-anim", "");
      if (io) io.observe(n); else n.classList.add("is-in");
    });
  }

  // ===== Scroll: medidas en caché, un cálculo por fotograma =====
  var hero = $("inicio"), bar = $("bar"), ticking = false, vh = window.innerHeight, oscuros = [], lastDark = null;
  var heroTitle = document.querySelector(".hero-title");
  function encajarTitulo() {
    heroTitle.style.fontSize = "";
    if (esEscritorio()) return;
    var libre = heroTitle.clientWidth, ancho = Math.max($("ht-1").offsetWidth, $("ht-2").offsetWidth);
    if (ancho > libre) heroTitle.style.fontSize = (parseFloat(getComputedStyle(heroTitle).fontSize) * libre / ancho * .98) + "px";
  }
  // Parallax: cada foto marcada se mueve más lenta que la página (solo mientras se ve)
  var plx = [];
  function medirParallax() {
    var y = window.scrollY;
    plx = [].map.call(document.querySelectorAll("[data-parallax]"), function (img) {
      var box = img.parentNode.getBoundingClientRect();
      return { img: img, top: box.top + y, h: box.height, f: parseFloat(img.getAttribute("data-parallax")) || .1, last: null };
    });
  }
  function moverParallax(y) {
    if (reduceMotion) return;
    for (var i = 0; i < plx.length; i++) {
      var p = plx[i];
      if (p.top + p.h < y - 100 || p.top > y + vh + 100) continue;
      var d = Math.round(((p.top + p.h / 2) - (y + vh / 2)) * -p.f);
      if (d !== p.last) { p.img.style.setProperty("--py", d + "px"); p.last = d; }
    }
  }
  function medir() {
    encajarTitulo();
    vh = window.innerHeight;
    seqMedir(); medirParallax();
    var y = window.scrollY, movil = !esEscritorio();
    oscuros = [].filter.call(document.querySelectorAll("[data-dark]"), function (d) {
      var v = d.getAttribute("data-dark"); return v !== "movil" || movil;
    }).map(function (d) { var r = d.getBoundingClientRect(); return [r.top + y, r.bottom + y]; });
  }
  function enScroll() {
    ticking = false;
    var y = window.scrollY;
    if (!reduceMotion && y < vh * 1.2) hero.style.setProperty("--hp", (Math.min(y / vh, 1)).toFixed(3));
    seqScroll(y); moverParallax(y);
    var yb = y + 40, dark = false;
    for (var k = 0; k < oscuros.length; k++) { if (yb >= oscuros[k][0] && yb <= oscuros[k][1]) { dark = true; break; } }
    if (dark !== lastDark) { bar.classList.toggle("on-dark", dark); lastDark = dark; }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(enScroll); } }, { passive: true });
  var tResize;
  window.addEventListener("resize", function () { clearTimeout(tResize); tResize = setTimeout(function () { medir(); enScroll(); }, 150); });
  window.addEventListener("load", function () { medir(); enScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medir(); enScroll(); });

  // Las fotos de la carta solo se piden cuando la carta se acerca
  if ("IntersectionObserver" in window) {
    var ioCarta = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fotosCarta = true; cargarFotoCarta(); ioCarta.disconnect(); } }, { rootMargin: "0px 0px 600px 0px" });
    ioCarta.observe($("carta"));
  } else { fotosCarta = true; }

  // ===== Portal al mercado =====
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
