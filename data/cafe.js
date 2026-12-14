/*
 * Datos de EME Café — TODO lo que cambia está aquí.
 * Rellena los [CAMPOS] con los datos reales (sácalos de su Instagram o pregúntales).
 * Los precios, platos y fotos son de ejemplo hasta tener la carta real.
 */
window.CAFE = {
  nombre: "EME Café",
  slogan: {
    es: "Tu nuevo lugar favorito.",
    en: "Your new favourite place."
  },
  intro: {
    es: "Café y gastronomía, todos los días de 8:30 am a 12:00 am.",
    en: "Coffee and food, every day from 8:30 am to midnight."
  },
  sobre: {
    es: "[HISTORIA DEL CAFÉ: quiénes lo llevan, desde cuándo, qué los hace distintos. 2–3 frases.]",
    en: "[CAFÉ STORY: who runs it, since when, what makes it different. 2–3 sentences.]"
  },

  // La frase de su pared
  manifiesto: ["Día bueno + café", "Día malo + café", "Estrés + café", "Felicidad + café", "Café + café"],

  // Contacto y ubicación
  ciudad: "[CIUDAD]",
  direccion: "[CALLE Y NÚMERO, ENTRE CALLES]",
  referencia: "[REFERENCIA: p. ej. frente al parque]",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=EME+Caf%C3%A9",
  whatsapp: "", // solo números con código de país, p. ej. "5355555555". Vacío = se ocultan los botones de WhatsApp.
  telefono: "", // p. ej. "+53 5 555 5555"
  instagram: "https://www.instagram.com/eme_cafe_",

  // Horario (zona horaria de Cuba). dias: 0 = domingo … 6 = sábado. "24:00" = medianoche
  horario: [
    { dias: [0, 1, 2, 3, 4, 5, 6], abre: "08:30", cierra: "24:00" }
  ],

  moneda: "CUP",

  // Carta de EJEMPLO — reemplazar por la real
  carta: [
    {
      id: "cafes",
      nombre: { es: "Cafés", en: "Coffee" },
      items: [
        { nombre: { es: "Café cubano", en: "Cuban espresso" }, desc: { es: "Corto, fuerte y dulce.", en: "Short, strong and sweet." }, precio: "[PRECIO]" },
        { nombre: { es: "Cortadito", en: "Cortadito" }, desc: { es: "Café con un toque de leche.", en: "Espresso with a splash of milk." }, precio: "[PRECIO]" },
        { nombre: { es: "Café con leche", en: "Café con leche" }, desc: { es: "Para empezar el día.", en: "To start the day." }, precio: "[PRECIO]" },
        { nombre: { es: "Capuchino", en: "Cappuccino" }, desc: { es: "Con espuma de leche.", en: "With milk foam." }, precio: "[PRECIO]" },
        { nombre: { es: "Café bombón", en: "Café bombón" }, desc: { es: "Con leche condensada.", en: "With condensed milk." }, precio: "[PRECIO]" },
        { nombre: { es: "Café frío", en: "Iced coffee" }, desc: { es: "Para el calor.", en: "For hot days." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "gastronomia",
      nombre: { es: "Gastronomía", en: "Food" },
      items: [
        { nombre: { es: "Plato de la casa", en: "House dish" }, desc: { es: "[DESCRIPCIÓN]", en: "[DESCRIPTION]" }, precio: "[PRECIO]" },
        { nombre: { es: "Sándwich cubano", en: "Cuban sandwich" }, desc: { es: "Jamón, queso y pierna.", en: "Ham, cheese and roast pork." }, precio: "[PRECIO]" },
        { nombre: { es: "Pan con tortilla", en: "Omelette sandwich" }, desc: { es: "Pan del día y tortilla.", en: "Fresh bread and omelette." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "dulces",
      nombre: { es: "Croissants y dulces", en: "Croissants & sweets" },
      items: [
        { nombre: { es: "Croissant", en: "Croissant" }, desc: { es: "Recién horneado.", en: "Freshly baked." }, precio: "[PRECIO]" },
        { nombre: { es: "Pastelito de guayaba", en: "Guava pastry" }, desc: { es: "Hojaldre recién hecho.", en: "Freshly baked puff pastry." }, precio: "[PRECIO]" },
        { nombre: { es: "Flan", en: "Flan" }, desc: { es: "Casero.", en: "Homemade." }, precio: "[PRECIO]" },
        { nombre: { es: "Cake del día", en: "Cake of the day" }, desc: { es: "Pregunta cuál hay hoy.", en: "Ask what we have today." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "bebidas",
      nombre: { es: "Bebidas", en: "Drinks" },
      items: [
        { nombre: { es: "Batido", en: "Milkshake" }, desc: { es: "De fruta de temporada.", en: "Seasonal fruit." }, precio: "[PRECIO]" },
        { nombre: { es: "Jugo natural", en: "Fresh juice" }, desc: { es: "Según lo que haya.", en: "Depending on availability." }, precio: "[PRECIO]" },
        { nombre: { es: "Refresco / agua", en: "Soda / water" }, desc: { es: "", en: "" }, precio: "[PRECIO]" }
      ]
    }
  ],

  // Galería: pon las fotos en assets/img/ y escribe aquí la ruta, p. ej. "assets/img/barra.jpg".
  // src vacío = se muestra un hueco con el texto.
  galeria: [
    { src: "assets/img/capuchino.jpg", alt: { es: "Capuchino con arte latte", en: "Cappuccino with latte art" } },
    { src: "assets/img/barra.jpg", alt: { es: "La barra", en: "The bar" } },
    { src: "assets/img/plato.jpg", alt: { es: "Uno de nuestros platos", en: "One of our dishes" } },
    { src: "assets/img/croissants.jpg", alt: { es: "Café y croissants", en: "Coffee and croissants" } },
    { src: "assets/img/rincon-verde.jpg", alt: { es: "El rincón verde y nuestra pared", en: "The green corner and our wall" } }
  ],

  // Portada: la taza recortada en círculo (fondo transparente)
  tazaPortada: "assets/img/hero-taza-3d.webp",

  // "El local" como escenas a pantalla completa
  local: [
    { palabra: "Barra", titulo: { es: "La barra", en: "The bar" }, texto: { es: "Madera, lámparas de mimbre y luz cálida. Siéntate donde prefieras.", en: "Wood, wicker lamps and warm light. Sit wherever you like." }, img: "assets/img/barra.jpg" },
    { palabra: "Pared", titulo: { es: "El rincón verde", en: "The green corner" }, texto: { es: "Cojines, plantas y la frase de nuestra pared: día bueno, día malo… café.", en: "Cushions, plants and the line on our wall: good day, bad day… coffee." }, img: "assets/img/rincon-verde.jpg" }
  ],

  // "Del grano a tu mesa": los pasos con foto. render: imagen PNG con fondo transparente (opcional) que flota sobre la escena. img vacía = hueco gris.
  pasos: [
    { palabra: "Café", titulo: { es: "Café hecho al momento", en: "Coffee made to order" }, texto: { es: "Espresso, cortadito o capuchino con arte latte. Se prepara cuando lo pides.", en: "Espresso, cortadito or a cappuccino with latte art. Made when you order it." }, img: "assets/img/capuchino.jpg", render: "assets/img/render-taza-s.webp" },
    { palabra: "Horno", titulo: { es: "Recién salido del horno", en: "Fresh from the oven" }, texto: { es: "Croissants y dulces para acompañar el café de la mañana o de la tarde.", en: "Croissants and sweets to go with your morning or afternoon coffee." }, img: "assets/img/croissants.jpg", render: "assets/img/render-croissant-s.webp" },
    { palabra: "Cocina", titulo: { es: "Cocina hasta medianoche", en: "Kitchen until midnight" }, texto: { es: "Platos para el mediodía y la noche, hasta las 12:00 am.", en: "Dishes for lunch and dinner, until 12:00 am." }, img: "assets/img/plato.jpg", render: "assets/img/render-hamburguesa-s.webp" }
  ],
  fotoPortada: "", // p. ej. "assets/img/portada.jpg"
  // Vídeo corto en bucle para la portada (un reel suyo, sin sonido, < 4 MB). Vacío = se ve la taza animada.
  videoPortada: "", // p. ej. "assets/video/portada.mp4"

  // El juego de la pared: cómo va tu día → qué café te toca
  animos: [
    { dia: { es: "Día bueno", en: "Good day" }, cafe: { es: "un capuchino para celebrarlo", en: "a cappuccino to celebrate" } },
    { dia: { es: "Día malo", en: "Bad day" }, cafe: { es: "un cortadito doble", en: "a double cortadito" } },
    { dia: { es: "Estrés", en: "Stress" }, cafe: { es: "un café con leche sin prisa", en: "an unhurried café con leche" } },
    { dia: { es: "Felicidad", en: "Happiness" }, cafe: { es: "café y un croissant", en: "coffee and a croissant" } },
    { dia: { es: "Café", en: "Coffee" }, cafe: { es: "otro café", en: "another coffee" } }
  ],

  // Su segundo negocio. url vacía = se muestra "Muy pronto".
  mercado: {
    nombre: "[NOMBRE DEL MERCADO]",
    texto: { es: "Del mismo equipo. Lo que te gusta aquí, para llevártelo a casa.", en: "Same team. What you love here, to take home." },
    url: ""
  }
};
