(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var C = window.CAFE;
  var TZ = "America/Havana";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esEscritorio = function () { return window.matchMedia("(min-width: 900px)").matches; };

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
      "footer.enlaces": "Enlaces", "footer.credito": "Web hecha por", "footer.frase": "¿Café? Café.",
      anterior: "Anterior", siguiente: "Siguiente", de: "de", abrimos: "Abrimos", cerramos: "Cerramos",
      hero1: "Tu nuevo", hero2: "lugar favorito.",
      abierto: "Abierto ahora · hasta las ", cerrado: "Cerrado ahora · abrimos a las ", abreHoy: "Abre hoy a las ",
      todosDias: "Todos los días", teToca: "Hoy te toca ",
      precios: "Precios en ", pronto: "Muy pronto", prontoTxt: "La web del mercado está en camino. Mientras tanto, pregúntanos en el café.",
      mercadoGen: "un mercado.", mercadoGenTxt: "Del mismo equipo, muy pronto. Lo que te gusta aquí, para llevártelo a casa.",
      moodsLabel: "Cómo va tu día",
      "brew.kicker": "A tu manera", "brew.titulo": "Prepáralo tú", "brew.texto": "Elige un café de la carta o mezcla los ingredientes y mira cómo se prepara.",
      "brew.carta": "De la carta", "brew.libre": "O a tu manera", "brew.vaciar": "Vaciar el vaso", "brew.pedir": "Pedir así por WhatsApp",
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
      "footer.enlaces": "Links", "footer.credito": "Website by", "footer.frase": "Coffee? Coffee.",
      anterior: "Previous", siguiente: "Next", de: "of", abrimos: "We open", cerramos: "We close",
      hero1: "Your new", hero2: "favourite place.",
      abierto: "Open now · until ", cerrado: "Closed now · we open at ", abreHoy: "Opens today at ",
      todosDias: "Every day", teToca: "Today you get ",
      precios: "Prices in ", pronto: "Coming soon", prontoTxt: "The market's website is on its way. Meanwhile, ask us at the café.",
      mercadoGen: "a market.", mercadoGenTxt: "Same team, coming soon. What you love here, to take home.",
      moodsLabel: "How's your day going",
      "brew.kicker": "Your way", "brew.titulo": "Make it yourself", "brew.texto": "Pick a coffee from the menu or mix the ingredients and watch it come together.",
      "brew.carta": "From the menu", "brew.libre": "Or your way", "brew.vaciar": "Empty the glass", "brew.pedir": "Order it on WhatsApp",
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
    var v = $("visit-status"); v.textContent = txt; v.classList.toggle("open", open);
  }

  function renderHorario() {
    var f = C.horario[0], b = $("big-hours");
    b.textContent = "";
    b.appendChild(el("span", "", h12(f.abre)));
    b.appendChild(el("span", "to", "– " + h12(f.cierra)));
  }

  // ===== Cinta =====
  function renderMarquee() {
    var track = $("marquee"); track.textContent = "";
    var frases = tr(C.pared) || [];
    for (var g = 0; g < 2; g++) {
      var grupo = el("div", "marquee-group");
      for (var r = 0; r < 2; r++) frases.forEach(function (f) {
        var i = f.indexOf("? "), it = el("span", "marquee-item");
        it.appendChild(document.createTextNode(i > -1 ? f.slice(0, i + 1) + " " : f));
        if (i > -1) it.appendChild(el("b", "", f.slice(i + 2)));
        it.insertAdjacentHTML("beforeend", '<svg class="onda" aria-hidden="true"><use href="#onda"/></svg>');
        grupo.appendChild(it);
      });
      track.appendChild(grupo);
    }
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
      if (k <= i + 1) { var im = c.querySelector("img[data-src]"); if (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); } }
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
  function seqScroll(y) {
    if (!seqPin) return;
    var p = Math.min(Math.max((y - seqTop) / (seqDist || 1), 0), 1);
    seqTrack.style.setProperty("--sx", (-p * seqDist).toFixed(1) + "px");
    seq.style.setProperty("--sp", Math.max(.1, p));
    seqMarcar(Math.round(p * (seqCards.length - 1)));
  }
  seqTrack.addEventListener("scroll", function () {
    if (seqPin) return;
    var max = seqTrack.scrollWidth - seqTrack.clientWidth, p = max > 0 ? seqTrack.scrollLeft / max : 0;
    seq.style.setProperty("--sp", Math.max(.1, p));
    seqMarcar(Math.round(p * (seqCards.length - 1)));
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
      if (cat.items.some(function (it) { return it.receta; })) foto.appendChild(crearMini(cat));
      else if (cat.foto) { var im = el("img", /\.webp$/.test(cat.foto) ? "render" : ""); im.alt = ""; im.decoding = "async"; im.setAttribute("data-src", cat.foto); im.setAttribute("data-cat", cat.id); foto.appendChild(im); }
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
    var lista = $("carta-lista"), conPrecio = false;
    lista.textContent = "";
    var cat = C.carta.find(function (c) { return c.id === tabActiva; }) || C.carta[0];
    cat.items.forEach(function (it) {
      var row = el("div", "item"), hay = !pendiente(it.precio);
      var k = recetasCarta().indexOf(it);
      if (k > -1) {
        var nb = el("button", "item-name item-pick", tr(it.nombre)); nb.type = "button"; row.setAttribute("data-k", k);
        nb.addEventListener("click", function () { elegirMini(k); });
        row.addEventListener("click", function (e) { if (e.target === row || e.target.className === "item-desc") elegirMini(k); });
        row.appendChild(nb);
      } else row.appendChild(el("span", "item-name", tr(it.nombre)));
      if (hay) { conPrecio = true; row.appendChild(el("span", "item-dots")); row.appendChild(el("span", "item-price", it.precio)); }
      else row.classList.add("sin-precio");
      var d = tr(it.desc); if (d) row.appendChild(el("span", "item-desc", d));
      if (it.receta) {
        var pb = el("button", "item-prep", T[lang].prepararla + " →"); pb.type = "button";
        pb.addEventListener("click", function () {
          var i = recetasCarta().indexOf(it);
          $("prepara").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: esEscritorio() ? "center" : "start" });
          setTimeout(function () { preparaReceta(i); }, reduceMotion ? 0 : 650);
        });
        row.appendChild(pb);
      }
      lista.appendChild(row);
    });
    $("carta-nota").textContent = conPrecio ? T[lang].precios + C.moneda + "." : "";
    if (cat.id === "cafes") pintaMini(mini.i);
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

  // ===== Prepáralo tú: el vaso se llena con lo que elijas =====
  // alto: cuánto sube en el vaso (unidades del SVG); max: veces que se puede añadir
  var ING = {
    espresso:   { alto: 50, max: 2, color: [46, 26, 18],    nombre: { es: "Espresso", en: "Espresso" } },
    leche:      { alto: 62, max: 3, color: [241, 233, 223], nombre: { es: "Leche caliente", en: "Hot milk" } },
    espuma:     { alto: 52, max: 2, color: [250, 247, 242], nombre: { es: "Espuma de leche", en: "Milk foam" } },
    condensada: { alto: 44, max: 1, color: [232, 211, 172], nombre: { es: "Leche condensada", en: "Condensed milk" } },
    azucar:     { alto: 14, max: 1, color: [192, 138, 85],  nombre: { es: "Azúcar batida", en: "Whipped sugar" } },
    hielo:      { alto: 24, max: 1, color: null,            nombre: { es: "Hielo", en: "Ice" } }
  };
  var ORDEN_ING = ["espresso", "leche", "espuma", "condensada", "azucar", "hielo"];
  var CAPACIDAD = 245, FONDO = 334, DUR = reduceMotion ? 0 : 950;
  var vaso = { espresso: 0, leche: 0, espuma: 0, condensada: 0, azucar: 0, hielo: 0 };
  var dib = { cond: 0, liq: 0, crema: 0, espuma: 0, col: [46, 26, 18] };
  var recetaActiva = null, colaT = [], animId = null;

  function recetasCarta() {
    var cafes = C.carta.find(function (c) { return c.id === "cafes"; });
    return cafes ? cafes.items.filter(function (it) { return it.receta; }) : [];
  }
  function cuenta(lista) { var o = {}; ORDEN_ING.forEach(function (k) { o[k] = 0; }); lista.forEach(function (k) { o[k]++; }); return o; }
  function altoTotal(v) { var a = 0; ORDEN_ING.forEach(function (k) { a += v[k] * ING[k].alto; }); return a; }
  function mezcla(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function rgb(c) { return "rgb(" + c.join(",") + ")"; }
  // Café con leche real: del espresso al caramelo, no al gris (t = cuánta leche hay)
  var TONOS = [[0, [46, 26, 18]], [.45, [112, 66, 38]], [.62, [150, 98, 60]], [.78, [190, 145, 102]], [1, [232, 214, 192]]];
  function tonoCafe(t) {
    for (var i = 1; i < TONOS.length; i++) if (t <= TONOS[i][0]) return mezcla(TONOS[i - 1][1], TONOS[i][1], (t - TONOS[i - 1][0]) / (TONOS[i][0] - TONOS[i - 1][0]));
    return TONOS[TONOS.length - 1][1];
  }

  // Lo que se ve: la condensada se queda abajo, el café y la leche se mezclan, la espuma flota
  function objetivo(v) {
    var e = v.espresso * ING.espresso.alto, l = v.leche * ING.leche.alto, col;
    if (e && l) col = tonoCafe(l / (l + e));
    else col = e ? ING.espresso.color : ING.leche.color;
    var liq = e + l, hielo = v.hielo ? ING.hielo.alto : 0;
    return {
      cond: v.condensada * ING.condensada.alto,
      liq: liq ? liq + hielo : 0,
      crema: v.azucar ? ING.azucar.alto : (e && !l && !v.espuma && !v.hielo ? 5 : 0),
      espuma: v.espuma * ING.espuma.alto,
      col: col
    };
  }
  function semiAncho(y) { return 74 - 14 * (y - 70) / 256; }
  function pinta(rect, y, h, fill) { rect.setAttribute("y", y.toFixed(1)); rect.setAttribute("height", Math.max(0, h).toFixed(1)); if (fill) rect.setAttribute("fill", fill); }
  function dibuja(d) {
    var y = FONDO;
    pinta($("l-cond"), y - d.cond, d.cond, rgb(ING.condensada.color)); y -= d.cond;
    pinta($("l-liq"), y - d.liq, d.liq, rgb(d.col)); y -= d.liq;
    pinta($("l-crema"), y - d.crema, d.crema, rgb(ING.azucar.color)); y -= d.crema;
    pinta($("l-espuma"), y - d.espuma, d.espuma, rgb(ING.espuma.color));
    pinta($("l-burbujas"), y - d.espuma, d.espuma); pinta($("l-espuma-borde"), y - d.espuma, d.espuma); y -= d.espuma;
    var top = $("l-top"), lleno = y < FONDO - 1;
    var cTop = d.espuma ? ING.espuma.color : d.crema ? ING.azucar.color : d.liq ? d.col : ING.condensada.color;
    top.setAttribute("cy", y.toFixed(1)); top.setAttribute("rx", semiAncho(y).toFixed(1));
    top.setAttribute("fill", rgb(mezcla(cTop, [255, 255, 255], .14))); top.style.opacity = lleno ? 1 : 0;
    pinta($("l-sombra"), y, FONDO - y);
    return y;
  }

  // Cubitos: flotan en la superficie o se quedan en el fondo si el vaso está vacío
  var CUBOS = [[96, -12], [132, 9], [166, -5]];
  function colocaHielo(sup) {
    var g = $("hielo"), n = vaso.hielo ? CUBOS.length : 0;
    while (g.children.length > n) g.removeChild(g.lastChild);
    while (g.children.length < n) {
      var r = document.createElementNS("http://www.w3.org/2000/svg", "rect"), k = g.children.length;
      r.setAttribute("class", "cubo"); r.setAttribute("width", "34"); r.setAttribute("height", "32"); r.setAttribute("rx", "7");
      r.style.transform = "translate(" + CUBOS[k][0] + "px, -60px) rotate(" + CUBOS[k][1] + "deg)";
      g.appendChild(r);
    }
    var flota = sup < FONDO - 30;
    requestAnimationFrame(function () {
      [].forEach.call(g.children, function (r, k) {
        var y = flota ? sup - 16 + (k % 2) * 9 : FONDO - 36 - (k === 1 ? 26 : 0);
        r.style.transform = "translate(" + CUBOS[k][0] + "px, " + y + "px) rotate(" + CUBOS[k][1] + "deg)";
      });
    });
  }

  function anima(colorChorro) {
    var desde = { cond: dib.cond, liq: dib.liq, crema: dib.crema, espuma: dib.espuma, col: dib.col.slice() };
    var hasta = objetivo(vaso), t0 = performance.now(), chorro = $("chorro");
    if (!desde.liq) desde.col = hasta.col;
    cancelAnimationFrame(animId);
    colocaHielo(FONDO - hasta.cond - hasta.liq - hasta.crema - hasta.espuma);
    if (colorChorro && DUR) { chorro.setAttribute("fill", rgb(colorChorro)); chorro.style.opacity = 1; }
    function paso(t) {
      var k = DUR ? Math.min(1, (t - t0) / DUR) : 1, e = 1 - Math.pow(1 - k, 3);
      dib = {
        cond: desde.cond + (hasta.cond - desde.cond) * e, liq: desde.liq + (hasta.liq - desde.liq) * e,
        crema: desde.crema + (hasta.crema - desde.crema) * e, espuma: desde.espuma + (hasta.espuma - desde.espuma) * e,
        col: mezcla(desde.col, hasta.col, e)
      };
      var sup = dibuja(dib);
      if (colorChorro && DUR) chorro.setAttribute("height", Math.max(0, (k < .8 ? sup : sup * (1 - (k - .8) * 5))).toFixed(1));
      if (colorChorro && DUR && k >= .8) chorro.setAttribute("y", (sup * (k - .8) * 5).toFixed(1));
      if (k < 1) animId = requestAnimationFrame(paso);
      else { chorro.style.opacity = 0; chorro.setAttribute("y", "0"); chorro.setAttribute("height", "0"); }
    }
    animId = requestAnimationFrame(paso);
    $("vaso").classList.toggle("caliente", !vaso.hielo && (vaso.espresso + vaso.leche) > 0);
  }

  function cabe(k) { return vaso[k] < ING[k].max && altoTotal(vaso) + ING[k].alto <= CAPACIDAD; }
  function anade(k, deReceta) {
    if (!cabe(k)) return;
    if (!deReceta) { recetaActiva = null; pararReceta(); }
    vaso[k]++;
    anima(ING[k].color);
    renderVaso();
  }
  function vacia() {
    ORDEN_ING.forEach(function (k) { vaso[k] = 0; });
    anima(null);
  }
  function pararReceta() { colaT.forEach(clearTimeout); colaT = []; }
  function preparaReceta(i) {
    var r = recetasCarta()[i]; if (!r) return;
    pararReceta(); recetaActiva = i; vacia(); renderVaso();
    var espera = (dib.cond + dib.liq + dib.espuma) > 0 ? DUR * .75 : 0;
    r.receta.forEach(function (k, n) {
      colaT.push(setTimeout(function () { anade(k, true); }, espera + n * (DUR + 180)));
    });
  }

  // Qué café es: si coincide con la carta lo nombra; si falta poco, lo dice
  function identifica() {
    var rs = recetasCarta(), total = 0, mejor = null;
    ORDEN_ING.forEach(function (k) { total += vaso[k]; });
    if (!total) return { tipo: "vacio" };
    for (var i = 0; i < rs.length; i++) {
      var c = cuenta(rs[i].receta), igual = true, sub = true, falta = [];
      ORDEN_ING.forEach(function (k) {
        if (c[k] !== vaso[k]) igual = false;
        if (vaso[k] > c[k]) sub = false;
        for (var n = vaso[k]; n < c[k]; n++) falta.push(k);
      });
      if (igual) return { tipo: "carta", item: rs[i] };
      if (sub && (!mejor || falta.length < mejor.falta.length)) mejor = { item: rs[i], falta: falta };
    }
    if (mejor && mejor.falta.length <= 2) return { tipo: "casi", item: mejor.item, falta: mejor.falta };
    return { tipo: "tuya" };
  }
  function listaIng(ks) {
    var t = T[lang], nombres = [];
    ks.forEach(function (k) { var nm = tr(ING[k].nombre).toLowerCase(); if (nombres.indexOf(nm) === -1) nombres.push(nm); });
    return nombres.length > 1 ? nombres.slice(0, -1).join(", ") + " " + t.y + " " + nombres[nombres.length - 1] : nombres[0];
  }
  function renderVaso() {
    var t = T[lang], r = identifica(), nombre = "", desc = "";
    if (r.tipo === "vacio") { nombre = t.vacio; desc = t.vacioTxt; }
    else if (r.tipo === "carta") { nombre = t.esUn + tr(r.item.nombre) + "."; desc = tr(r.item.desc); }
    else if (r.tipo === "casi") { nombre = t.casi; desc = t.anade + listaIng(r.falta) + t.tendras + tr(r.item.nombre) + "."; }
    else {
      var usados = []; ORDEN_ING.forEach(function (k) { for (var n = 0; n < vaso[k]; n++) usados.push(k); });
      nombre = t.tuya; desc = t.conIng + listaIng(usados) + ".";
    }
    $("brew-name").textContent = nombre; $("brew-desc").textContent = desc;
    [].forEach.call($("brew-recipes").children, function (b, i) { b.setAttribute("aria-pressed", i === recetaActiva && r.tipo === "carta" ? "true" : "false"); });
    [].forEach.call($("brew-ings").children, function (b) {
      var k = b.getAttribute("data-ing"); b.disabled = !cabe(k);
      b.querySelector(".ing-n").textContent = vaso[k] ? "×" + vaso[k] : "";
    });
    var pedir = $("brew-pedir");
    pedir.hidden = !C.whatsapp || r.tipo === "vacio";
    if (!pedir.hidden) pedir.href = waUrl(t.pedirMsg + (r.tipo === "carta" ? tr(r.item.nombre) : listaIng(ORDEN_ING.filter(function (k) { return vaso[k]; }))) + ".");
  }
  function renderBrew() {
    var rec = $("brew-recipes"), ings = $("brew-ings");
    rec.textContent = ""; ings.textContent = "";
    recetasCarta().forEach(function (it, i) {
      var b = el("button", "chip", tr(it.nombre)); b.type = "button";
      b.addEventListener("click", function () { preparaReceta(i); });
      rec.appendChild(b);
    });
    ORDEN_ING.forEach(function (k) {
      var b = el("button", "ing"); b.type = "button"; b.setAttribute("data-ing", k);
      var dot = el("span", "ing-dot" + (k === "hielo" ? " ing-hielo" : ""));
      if (ING[k].color) dot.style.background = rgb(ING[k].color);
      b.appendChild(dot); b.appendChild(el("span", "", tr(ING[k].nombre))); b.appendChild(el("span", "ing-n"));
      b.setAttribute("aria-label", T[lang].anadirIng + tr(ING[k].nombre));
      b.addEventListener("click", function () { anade(k, false); });
      ings.appendChild(b);
    });
    renderVaso();
  }
  $("brew-reset").addEventListener("click", function () { pararReceta(); recetaActiva = null; vacia(); renderVaso(); });
  dibuja(dib);

  // ===== Carta · Cafés: el vaso que se sirve solo encima de la carta =====
  var mini = { i: 0, box: null, tocado: false, visible: false };
  var VASO_SVG = '<svg class="mv-svg" viewBox="44 0 212 362" aria-hidden="true"><defs><clipPath id="mv-in"><path d="M76 70 L90 326 Q150 340 210 326 L224 70 Z"/></clipPath></defs>' +
    '<ellipse class="mv-sombra" cx="150" cy="344" rx="98" ry="10"/><g class="mv-capas" clip-path="url(#mv-in)"></g>' +
    '<path class="mv-cuerpo" d="M72 64 L87 330 Q150 346 213 330 L228 64"/><path class="mv-fondo" d="M89 318 Q150 332 211 318 L213 330 Q150 346 87 330 Z"/>' +
    '<ellipse class="mv-borde" cx="150" cy="66" rx="77" ry="9"/>' +
    '<g class="vapor mv-vapor"><path d="M126 52c-9-10 9-16 0-28s8-16 2-24"/><path d="M152 50c-9-10 9-16 0-28s8-16 2-24"/><path d="M176 52c-9-10 9-16 0-28s8-16 2-24"/></g></svg>';
  var FLECHA = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function svgEl(tag, at) { var n = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in at) n.setAttribute(k, at[k]); return n; }

  function crearMini(cat) {
    var t = T[lang], box = el("div", "menu-vaso");
    box.setAttribute("data-cat", cat.id);
    box.innerHTML = VASO_SVG +
      '<div class="mv-info"><p class="mv-num"></p><p class="mv-name" aria-live="polite"></p><p class="mv-ings"></p><button type="button" class="mv-prep"></button></div>' +
      '<div class="mv-nav"><button type="button" class="mv-btn mv-prev">' + FLECHA + '</button><button type="button" class="mv-btn mv-next">' + FLECHA + '</button></div>';
    box.querySelector(".mv-prev").setAttribute("aria-label", t.anterior);
    box.querySelector(".mv-next").setAttribute("aria-label", t.siguiente);
    box.querySelector(".mv-prep").textContent = t.prepTu + " →";
    box.querySelector(".mv-prev").addEventListener("click", function () { mini.tocado = true; pintaMini(mini.i - 1); });
    box.querySelector(".mv-next").addEventListener("click", function () { mini.tocado = true; pintaMini(mini.i + 1); });
    box.querySelector(".mv-svg").addEventListener("click", function () { mini.tocado = true; pintaMini(mini.i); });
    box.querySelector(".mv-prep").addEventListener("click", function () {
      var i = mini.i;
      $("prepara").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: esEscritorio() ? "center" : "start" });
      setTimeout(function () { preparaReceta(i); }, reduceMotion ? 0 : 650);
    });
    // Deslizar con el dedo para cambiar de café
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { mini.tocado = true; pintaMini(mini.i + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
    mini.box = box;
    return box;
  }

  function pintaMini(i) {
    var rs = recetasCarta(), box = mini.box; if (!box || !rs.length) return;
    mini.i = (i + rs.length) % rs.length;
    var it = rs[mini.i], v = cuenta(it.receta), d = objetivo(v), g = box.querySelector(".mv-capas"), t = T[lang];
    g.textContent = "";
    var y = FONDO, k = v.hielo ? 1 : 0, paso = .45;
    function capa(h, fill, extras) {
      if (h <= 0) return;
      var at = { x: 60, y: (y - h).toFixed(1), width: 180, height: h.toFixed(1) };
      [fill].concat(extras || []).forEach(function (f) {
        var r = svgEl("rect", at); r.setAttribute("fill", f); r.setAttribute("class", "mv-capa"); r.style.animationDelay = (k * paso) + "s"; g.appendChild(r);
      });
      y -= h; k++;
    }
    capa(d.cond, rgb(ING.condensada.color));
    capa(d.liq, rgb(d.col));
    capa(d.crema, rgb(ING.azucar.color));
    capa(d.espuma, rgb(ING.espuma.color), ["url(#burbujas)", "url(#espuma-borde)"]);
    var cTop = d.espuma ? ING.espuma.color : d.crema ? ING.azucar.color : d.liq ? d.col : ING.condensada.color;
    var sombra = svgEl("rect", { x: 60, y: y.toFixed(1), width: 180, height: (FONDO - y).toFixed(1), fill: "url(#liq-sombra)", "class": "mv-fade" });
    sombra.style.animationDelay = (k * paso) + "s"; g.appendChild(sombra);
    var top = svgEl("ellipse", { cx: 150, cy: y.toFixed(1), rx: semiAncho(y).toFixed(1), ry: 7, fill: rgb(mezcla(cTop, [255, 255, 255], .14)), "class": "mv-fade" });
    top.style.animationDelay = (k * paso - .1) + "s"; g.appendChild(top);
    if (v.hielo) CUBOS.forEach(function (c, n) {
      var w = svgEl("g", { transform: "translate(" + c[0] + " " + (y - 16 + (n % 2) * 9).toFixed(1) + ") rotate(" + c[1] + " 17 16)" });
      var r = svgEl("rect", { width: 34, height: 32, rx: 7, "class": "mv-cubo" }); r.style.animationDelay = (n * .12) + "s";
      w.appendChild(r); g.appendChild(w);
    });
    box.querySelector(".mv-svg").classList.toggle("caliente", !v.hielo);
    box.querySelector(".mv-num").textContent = (mini.i < 9 ? "0" : "") + (mini.i + 1) + " / " + (rs.length < 10 ? "0" : "") + rs.length;
    box.querySelector(".mv-name").textContent = tr(it.nombre);
    var ings = [];
    ORDEN_ING.forEach(function (key) { if (v[key]) ings.push(tr(ING[key].nombre) + (v[key] > 1 ? " ×" + v[key] : "")); });
    box.querySelector(".mv-ings").textContent = ings.join(" · ");
    // En la lista se marca el café que se está sirviendo
    [].forEach.call($("carta-lista").querySelectorAll("[data-k]"), function (row) { row.classList.toggle("actual", +row.getAttribute("data-k") === mini.i); });
  }
  function elegirMini(k) {
    mini.tocado = true; pintaMini(k);
    if (!esEscritorio()) {
      var r = $("menu-photo").getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight) $("menu-photo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
  }
  // Mientras nadie lo toque, va sirviendo un café tras otro (solo si se ve)
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { mini.visible = es[0].isIntersecting; }, { threshold: .4 }).observe($("menu-photo"));
  if (!reduceMotion) setInterval(function () {
    if (!mini.tocado && mini.visible && !document.hidden && tabActiva === "cafes") pintaMini(mini.i + 1);
  }, 5200);

  function renderMercado() {
    var t = T[lang], sin = pendiente(C.mercado.nombre);
    $("mercado-nombre").textContent = sin ? t.mercadoGen : C.mercado.nombre;
    $("mercado-texto").textContent = sin ? t.mercadoGenTxt : tr(C.mercado.texto);
    $("mercado-btn").hidden = sin && !C.mercado.url;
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
    renderTextos(); renderEstado(); renderHorario(); renderMarquee();
    renderRecorrido(); renderAnimos(animar); renderCarta(); renderBrew(); renderMercado();
    marcarReveal(); medir(); enScroll();
  }

  // ===== Aparición suave al bajar =====
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function marcarReveal() {
    var sel = ".brew-head > *, .brew-controls, .seq-head, .menu-body > .kicker, .menu-body > h2, .tabs, .menu-photo, .wall-inner > *, .visit-main > *, .visit-hours > *, .reserve-inner > *, .market > *, .footer-top > *";
    document.querySelectorAll(sel).forEach(function (n, i) {
      if (n.hasAttribute("data-reveal")) return;
      n.setAttribute("data-reveal", "");
      var hermano = n.previousElementSibling && n.previousElementSibling.hasAttribute("data-reveal");
      if (hermano) n.style.setProperty("--d", Math.min(.08 * (Array.prototype.indexOf.call(n.parentNode.children, n)), .4) + "s");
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
  function medir() {
    encajarTitulo();
    vh = window.innerHeight;
    seqMedir();
    var y = window.scrollY, movil = !esEscritorio();
    oscuros = [].filter.call(document.querySelectorAll("[data-dark], .marquee"), function (d) {
      var v = d.getAttribute("data-dark"); return v !== "movil" || movil;
    }).map(function (d) { var r = d.getBoundingClientRect(); return [r.top + y, r.bottom + y]; });
  }
  function enScroll() {
    ticking = false;
    var y = window.scrollY;
    if (!reduceMotion && y < vh * 1.2) hero.style.setProperty("--hp", (Math.min(y / vh, 1)).toFixed(3));
    seqScroll(y);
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
