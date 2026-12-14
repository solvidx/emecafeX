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
      "carta.titulo": "La carta", "galeria.titulo": "El local",
      "visita.titulo": "Dónde estamos", "visita.comoLlegar": "Cómo llegar", "visita.todos": "Todos los días",
      "reserva.titulo": "Reserva tu mesa",
      "reserva.texto": "Rellena los datos y se abrirá WhatsApp con el mensaje listo para enviar.",
      "reserva.nombre": "Nombre", "reserva.dia": "Día", "reserva.hora": "Hora", "reserva.personas": "Personas",
      "reserva.enviar": "Enviar por WhatsApp", "reserva.sinWa": "Escríbenos por Instagram para reservar.",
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
      "carta.titulo": "The menu", "galeria.titulo": "The place",
      "visita.titulo": "Where we are", "visita.comoLlegar": "Get directions", "visita.todos": "Every day",
      "reserva.titulo": "Book your table",
      "reserva.texto": "Fill in the details and WhatsApp will open with the message ready to send.",
      "reserva.nombre": "Name", "reserva.dia": "Day", "reserva.hora": "Time", "reserva.personas": "Guests",
      "reserva.enviar": "Send via WhatsApp", "reserva.sinWa": "Message us on Instagram to book.",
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

  function renderCarta(animar) {
    var tabs = $("carta-tabs"), lista = $("carta-lista");
    tabs.textContent = ""; lista.textContent = "";
    C.carta.forEach(function (cat) {
      var b = el("button", "tab", tr(cat.nombre));
      b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", cat.id === tabActiva ? "true" : "false");
      b.addEventListener("click", function () {
        if (tabActiva === cat.id) return;
        tabActiva = cat.id;
        if (reduceMotion) return renderCarta(false);
        lista.classList.add("fading");
        setTimeout(function () { renderCarta(false); lista.classList.remove("fading"); }, 300);
      });
      tabs.appendChild(b);
    });
    var cat = C.carta.find(function (c) { return c.id === tabActiva; }) || C.carta[0];
    cat.items.forEach(function (it, i) {
      var row = el("div", "item");
      row.appendChild(el("span", "item-name", tr(it.nombre)));
      row.appendChild(el("span", "item-dots"));
      row.appendChild(el("span", "item-price", it.precio));
      var d = tr(it.desc); if (d) row.appendChild(el("span", "item-desc", d));
      lista.appendChild(row);
    });
    $("carta-nota").textContent = T[lang].precios + C.moneda + ".";
  }

  function foto(src, alt) {
    if (src) { var i = el("img"); i.src = src; i.alt = alt; i.loading = "lazy"; i.decoding = "async"; return i; }
    return el("div", "ph", alt);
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
    if (C.whatsapp) { var w = $("wa-float"); w.hidden = false; w.href = waUrl(T[lang].waHola); }
    else { $("reserva-form").hidden = true; $("reserva-sin-wa").hidden = false; }
  }

  function render(animar) { renderTextos(); renderEstado(); renderHorario(); renderAnimos(animar); renderCarta(false); renderMercado(); renderEscenas(); if (typeof medir === "function") { medir(); } }

  // ESCENAS: secciones a pantalla completa cuya foto y texto cambian con el scroll (en móvil, con los puntos)
  var escenas = [];
  // ===== Secuencias de fotogramas: un vídeo cortado en imágenes que avanza con el scroll =====
  function Secuencia(base, n, canvas) {
    this.base = base; this.n = n; this.canvas = canvas; this.ctx = canvas.getContext("2d");
    this.imgs = []; this.listo = []; this.quiero = 0; this.actual = -1; this.cargando = false;
  }
  Secuencia.prototype.ruta = function (i) { return this.base + (i < 10 ? "0" : "") + i + ".webp"; };
  Secuencia.prototype.cargar = function (soloPrimero) {
    var s = this;
    var uno = function (i) {
      if (s.imgs[i]) return;
      var img = new Image(); img.decoding = "async";
      img.onload = function () { s.listo[i] = true; if (s.actual === -1 || i === Math.floor(s.quiero) || i === Math.floor(s.quiero) + 1) { s.actual = null; s.ver(s.quiero); } };
      img.src = s.ruta(i); s.imgs[i] = img;
    };
    uno(0);
    if (soloPrimero || s.cargando) return;
    s.cargando = true;
    for (var i = 1; i < s.n; i++) uno(i);
  };
  // f puede tener decimales: entre dos fotogramas se funden, así el movimiento es suave aunque haya pocos
  Secuencia.prototype.ver = function (f) {
    f = Math.max(0, Math.min(this.n - 1, f)); this.quiero = f;
    var k = Math.floor(f); while (k > 0 && !this.listo[k]) k--;   // el fotograma más cercano ya cargado
    if (!this.listo[k]) return;
    var sig = k + 1 < this.n && this.listo[k + 1] && k === Math.floor(f) ? f - k : 0;
    sig = Math.min(Math.max((sig - .35) / .3, 0), 1);   // se funden solo en el tramo central: casi siempre se ve un fotograma nítido
    var clave = k + Math.round(sig * 20) / 20;
    if (clave === this.actual) return;
    this.actual = clave;
    var w = this.canvas.width, h = this.canvas.height;
    this.ctx.globalAlpha = 1; this.ctx.drawImage(this.imgs[k], 0, 0, w, h);
    if (sig > .04) { this.ctx.globalAlpha = sig; this.ctx.drawImage(this.imgs[k + 1], 0, 0, w, h); this.ctx.globalAlpha = 1; }
  };
  var heroSeq = null;
  (function () {
    var cv = $("hero-canvas"); if (!cv) return;
    heroSeq = new Secuencia("assets/seq/taza/", 30, cv);
    heroSeq.cargar(true);
    window.addEventListener("load", function () { heroSeq.cargar(false); });
  })();
  // Las animaciones de los pasos se cargan solo cuando la sección se acerca
  function cargarSecuenciasCerca(y) {
    for (var j = 0; j < escenas.length; j++) {
      var sc = escenas[j];
      if (!sc.seqs || sc.seqsCargadas) continue;
      if (y + vh * 2.2 > sc.top) { sc.seqsCargadas = true; sc.seqs.forEach(function (s) { if (s) s.cargar(false); }); }
    }
  }

  function crearEscena(section, items) {
    var sc = { el: section, items: items, i: 0 };
    section.textContent = "";
    // En móvil cada escena ocupa menos scroll, así el cambio llega antes
    var movil = window.matchMedia("(max-width: 900px)").matches;
    section.style.height = movil ? (items.length * 60 + 40) + "svh" : (items.length * 100) + "vh";
    var sticky = el("div", "scene-sticky");
    sc.word = el("p", "scene-word"); sc.word.setAttribute("aria-hidden", "true");
    var media = el("div", "scene-media"), tilt = el("div", "scene-tilt");
    media.appendChild(tilt);
    sc.copy = el("div", "scene-copy");
    sc.count = el("p", "scene-count"); sc.title = el("h2"); sc.text = el("p", "scene-text");
    sc.dots = el("div", "scene-dots"); sc.dots.setAttribute("role", "tablist");
    sc.copy.appendChild(sc.count); sc.copy.appendChild(sc.title); sc.copy.appendChild(sc.text);
    sticky.appendChild(sc.word); sticky.appendChild(media); sticky.appendChild(sc.copy); sticky.appendChild(sc.dots);
    section.appendChild(sticky);
    var capa = el("div", "scene-renders"); capa.setAttribute("aria-hidden", "true");
    sc.renders = [];
    sc.figs = items.map(function (p, i) {
      var fig = el("figure"), r = null;
      if (p.seq) {
        // Animación de vídeo en el marco grande y la foto real del café en pequeño
        var cv = document.createElement("canvas"); cv.width = 540; cv.height = 960;
        cv.setAttribute("role", "img"); cv.setAttribute("aria-label", tr(p.titulo));
        fig.appendChild(cv);
        sc.seqs = sc.seqs || []; sc.seqs[i] = new Secuencia(p.seq, p.frames || 30, cv); sc.seqs[i].cargar(true);
        if (p.img) { r = el("img", "scene-render scene-thumb"); r.src = p.img; r.alt = tr(p.titulo); r.decoding = "async"; r.loading = "lazy"; capa.appendChild(r); }
      } else {
        fig.appendChild(foto(p.img, tr(p.titulo)));
        if (p.render) { r = el("img", "scene-render"); r.src = p.render; r.alt = ""; r.decoding = "async"; capa.appendChild(r); }
      }
      tilt.appendChild(fig);
      sc.renders.push(r);
      var d = el("button"); d.type = "button"; d.setAttribute("role", "tab");
      d.addEventListener("click", function () { irEscena(sc, i, true); });
      sc.dots.appendChild(d);
      return fig;
    });
    tilt.appendChild(capa);
    sc.capa = capa;
    // Inclinación 3D de la foto siguiendo el ratón (solo con ratón y si no se pide menos movimiento)
    if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
      var tq = false, ex = 0, ey = 0;
      media.addEventListener("pointermove", function (e) {
        ex = e.clientX; ey = e.clientY;
        if (tq) return; tq = true;
        requestAnimationFrame(function () {
          tq = false;
          var r = media.getBoundingClientRect(), x = (ex - r.left) / r.width - .5, y = (ey - r.top) / r.height - .5;
          tilt.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); tilt.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
        });
      });
      media.addEventListener("pointerleave", function () { tilt.style.setProperty("--ry", "0deg"); tilt.style.setProperty("--rx", "0deg"); });
    }
    // Deslizar el dedo sobre la foto cambia de escena
    var x0 = null;
    media.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    media.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) < 40) return;
      var n = Math.max(0, Math.min(items.length - 1, sc.i + (dx < 0 ? 1 : -1)));
      irEscena(sc, n, true);
    }, { passive: true });
    pintarEscena(sc, false);
    return sc;
  }
  function pintarEscena(sc, animar) {
    var p = sc.items[sc.i], t = T[lang];
    var poner = function () {
      sc.title.textContent = tr(p.titulo);
      sc.text.textContent = tr(p.texto);
      sc.count.textContent = (sc.i + 1) + ".";
      var sm = el("small", "", t.de === "de" ? "de " + sc.items.length : "of " + sc.items.length); sc.count.appendChild(sm);
      sc.word.textContent = p.palabra;
    };
    if (animar && !reduceMotion) { sc.copy.classList.add("fading"); setTimeout(function () { poner(); sc.copy.classList.remove("fading"); }, 180); }
    else poner();
    sc.figs.forEach(function (f, i) { f.classList.toggle("on", i === sc.i); });
    sc.renders.forEach(function (r, i) { if (r) r.classList.toggle("on", i === sc.i); });
    [].forEach.call(sc.dots.children, function (b, i) { b.setAttribute("aria-selected", i === sc.i ? "true" : "false"); b.setAttribute("aria-label", (i + 1) + " " + t.de + " " + sc.items.length); });
  }
  function irEscena(sc, i, desdeClick) {
    if (i === sc.i) return;
    sc.i = i; pintarEscena(sc, true);
    if (desdeClick) {
      var top = (sc.top || sc.el.offsetTop) + (sc.recorrido || (sc.el.offsetHeight - window.innerHeight)) * (i + .5) / sc.items.length;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  function renderEscenas() {
    escenas = [];
    document.querySelectorAll("[data-scene]").forEach(function (sec) {
      var items = C[sec.getAttribute("data-scene")];
      if (items && items.length) escenas.push(crearEscena(sec, items));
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
    var hw = Math.max(160, Math.min(W * 0.8, hueco / 0.86));
    heroSticky.style.setProperty("--hw", Math.round(hw) + "px");
    heroSticky.style.setProperty("--hy", Math.round((tb + ft) / 2) + "px");
  }
  function medir() {
    encajarPortada();
    vh = window.innerHeight;
    var y = window.scrollY;
    heroRecorrido = Math.max(0, heroEl.offsetHeight - vh);
    escenas.forEach(function (sc) {
      var r = sc.el.getBoundingClientRect();
      sc.top = r.top + y; sc.alto = sc.el.offsetHeight; sc.recorrido = Math.max(1, sc.alto - vh);
      sc.lastRp = null;
    });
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
      if (hp !== lastPy) { heroSticky.style.setProperty("--p", hp); lastPy = hp; if (heroSeq) heroSeq.ver(Math.min(hp / .9, 1) * 29); }
    }
    // Barra de vidrio: oscura sobre secciones negras
    var yb = y + 40, dark = false;
    for (var k = 0; k < oscuros.length; k++) { if (yb >= oscuros[k][0] && yb <= oscuros[k][1]) { dark = true; break; } }
    if (dark !== lastDark) { topbar.classList.toggle("on-dark", dark); lastDark = dark; }
    cargarSecuenciasCerca(y);
    // Escenas: paso activo, su animación avanza con el scroll y un leve vaivén del objeto 3D
    for (var j = 0; j < escenas.length; j++) {
      var sc = escenas[j], prog = (y - sc.top) / sc.recorrido;
      if (prog < -0.2 || prog > 1.2) continue;
      var pc = Math.min(Math.max(prog, 0), 0.9999), n = sc.items.length;
      var i = Math.floor(pc * n);
      if (i !== sc.i) { sc.i = i; pintarEscena(sc, true); }
      if (sc.seqs && sc.seqs[i]) {
        var lp = reduceMotion ? 1 : Math.min(Math.max((pc * n - i - .06) / .78, 0), 1);
        sc.seqs[i].ver(lp * (sc.seqs[i].n - 1));
      }
      if (!reduceMotion && sc.capa) {
        var local = pc * n - i, rp = Math.round((0.5 - local) * 28);
        if (rp !== sc.lastRp) { sc.capa.style.setProperty("--rp", rp + "px"); sc.lastRp = rp; }
      }
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(enScroll); } }, { passive: true });
  var tResize;
  window.addEventListener("resize", function () { clearTimeout(tResize); tResize = setTimeout(function () { medir(); enScroll(); }, 150); });
  window.addEventListener("load", function () { medir(); enScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medir(); enScroll(); });

  // Precarga: decodifica las fotos y los objetos 3D antes de que hagan falta, para que el cambio no dé tirones
  function precargar() {
    document.querySelectorAll(".scenes img").forEach(function (img) {
      img.loading = "eager";
      if (img.decode) img.decode().catch(function () {});
    });
  }
  window.addEventListener("load", function () { (window.requestIdleCallback || function (f) { setTimeout(f, 400); })(precargar); });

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
