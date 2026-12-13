(function () {
  "use strict";
  var C = window.CAFE;
  var TZ = "America/Havana";

  var T = {
    es: {
      "nav.sobre": "Nosotros", "nav.carta": "Carta", "nav.galeria": "Galería", "nav.visitanos": "Visítanos",
      "cta.reservar": "Reservar", "cta.carta": "Ver la carta", "cta.reservarMesa": "Reservar mesa",
      "sobre.eyebrow": "Nosotros", "sobre.titulo": "Café para cada momento",
      "carta.eyebrow": "La carta", "carta.titulo": "Lo que servimos",
      "galeria.eyebrow": "Galería", "galeria.titulo": "Pásate a vernos",
      "visita.eyebrow": "Visítanos", "visita.titulo": "Dónde estamos", "visita.comoLlegar": "Cómo llegar",
      "visita.horario": "Horario",
      "reserva.eyebrow": "Reservas", "reserva.titulo": "Reserva tu mesa",
      "reserva.texto": "Rellena los datos y se abrirá WhatsApp con el mensaje listo para enviar.",
      "reserva.nombre": "Nombre", "reserva.dia": "Día", "reserva.hora": "Hora", "reserva.personas": "Personas",
      "reserva.enviar": "Enviar por WhatsApp", "reserva.sinWa": "Escríbenos por Instagram para reservar.",
      "footer.enlaces": "Enlaces", "footer.credito": "Web hecha por",
      abierto: "Abierto ahora · cierra a las ", cerrado: "Cerrado ahora", abreHoy: "Cerrado · abre hoy a las ",
      precios: "Precios en ", cerradoDia: "Cerrado",
      dias: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
      msg: function (f) { return "Hola, quiero reservar en " + C.nombre + ".\nNombre: " + f.nombre + "\nDía: " + f.dia + "\nHora: " + f.hora + "\nPersonas: " + f.personas; },
      waHola: "Hola, " + C.nombre + "!"
    },
    en: {
      "nav.sobre": "About", "nav.carta": "Menu", "nav.galeria": "Gallery", "nav.visitanos": "Visit",
      "cta.reservar": "Book", "cta.carta": "See the menu", "cta.reservarMesa": "Book a table",
      "sobre.eyebrow": "About", "sobre.titulo": "Coffee for every moment",
      "carta.eyebrow": "The menu", "carta.titulo": "What we serve",
      "galeria.eyebrow": "Gallery", "galeria.titulo": "Come and see us",
      "visita.eyebrow": "Visit us", "visita.titulo": "Where we are", "visita.comoLlegar": "Get directions",
      "visita.horario": "Opening hours",
      "reserva.eyebrow": "Bookings", "reserva.titulo": "Book your table",
      "reserva.texto": "Fill in the details and WhatsApp will open with the message ready to send.",
      "reserva.nombre": "Name", "reserva.dia": "Day", "reserva.hora": "Time", "reserva.personas": "Guests",
      "reserva.enviar": "Send via WhatsApp", "reserva.sinWa": "Message us on Instagram to book.",
      "footer.enlaces": "Links", "footer.credito": "Website by",
      abierto: "Open now · closes at ", cerrado: "Closed now", abreHoy: "Closed · opens today at ",
      precios: "Prices in ", cerradoDia: "Closed",
      dias: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      msg: function (f) { return "Hi, I'd like to book a table at " + C.nombre + ".\nName: " + f.nombre + "\nDay: " + f.dia + "\nTime: " + f.hora + "\nGuests: " + f.personas; },
      waHola: "Hi, " + C.nombre + "!"
    }
  };

  var lang = "es";
  try { lang = localStorage.getItem("eme-lang") || "es"; } catch (e) {}
  if (!T[lang]) lang = "es";
  var tabActiva = C.carta[0] && C.carta[0].id;

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function tr(obj) { return obj ? (obj[lang] || obj.es || "") : ""; }
  function waUrl(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }

  // Hora actual en Cuba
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
    var t = T[lang], ul = $("horario"), hoy = ahoraCuba().dia;
    ul.textContent = "";
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var f = franjaDe(d), li = el("li", d === hoy ? "today" : "");
      li.appendChild(el("span", "", t.dias[d]));
      li.appendChild(el("span", "", f ? h12(f.abre) + " – " + h12(f.cierra) : t.cerradoDia));
      ul.appendChild(li);
    });
  }

  function renderCarta() {
    var tabs = $("carta-tabs"), lista = $("carta-lista");
    tabs.textContent = ""; lista.textContent = "";
    C.carta.forEach(function (cat) {
      var b = el("button", "tab", tr(cat.nombre));
      b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", cat.id === tabActiva ? "true" : "false");
      b.addEventListener("click", function () { tabActiva = cat.id; renderCarta(); });
      tabs.appendChild(b);
    });
    var cat = C.carta.find(function (c) { return c.id === tabActiva; }) || C.carta[0];
    cat.items.forEach(function (it) {
      var row = el("div", "item");
      row.appendChild(el("span", "item-name", tr(it.nombre)));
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

  function renderGaleria() {
    var g = $("galeria-grid"); g.textContent = "";
    C.galeria.forEach(function (f) { var fig = el("figure"); fig.appendChild(foto(f.src, tr(f.alt))); g.appendChild(fig); });
    var h = $("hero-photo"); h.textContent = ""; h.appendChild(foto(C.fotoPortada, C.nombre));
  }

  function renderTextos() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (t[k]) n.textContent = t[k]; });
    $("slogan").textContent = tr(C.slogan);
    $("intro").textContent = tr(C.intro);
    $("sobre-texto").textContent = tr(C.sobre);
    $("lang-toggle").textContent = lang === "es" ? "EN" : "ES";
    $("lang-toggle").setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  }

  function renderFijos() {
    $("direccion").textContent = C.direccion + ", " + C.ciudad;
    $("referencia").textContent = C.referencia;
    $("maps-link").href = C.mapsUrl;
    $("ig-link").href = C.instagram;
    var man = $("manifiesto"); (C.manifiesto || []).forEach(function (m) { man.appendChild(el("li", "", m)); });
    if (C.telefono) { var tel = $("tel-link"); tel.hidden = false; tel.textContent = C.telefono; tel.href = "tel:" + C.telefono.replace(/\s/g, ""); }
    if (C.whatsapp) { var w = $("wa-float"); w.hidden = false; w.href = waUrl(T[lang].waHola); }
    else { $("reserva-form").hidden = true; $("reserva-sin-wa").hidden = false; }
  }

  function render() { renderTextos(); renderEstado(); renderHorario(); renderCarta(); renderGaleria(); }

  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("eme-lang", lang); } catch (e) {}
    render();
    if (C.whatsapp) $("wa-float").href = waUrl(T[lang].waHola);
  });

  // La reserva no se guarda en ningún servidor: solo abre WhatsApp con el mensaje.
  $("reserva-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target), f = {};
    fd.forEach(function (v, k) { f[k] = String(v).trim(); });
    window.open(waUrl(T[lang].msg(f)), "_blank", "noopener");
  });

  renderFijos();
  render();
  setInterval(renderEstado, 60000);
})();
