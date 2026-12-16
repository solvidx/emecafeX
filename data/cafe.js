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

  // La frase de su pared, tal como está escrita en el local (pregunta? respuesta)
  pared: {
    es: ["¿Día bueno? Café.", "¿Día malo? Café.", "¿Estrés? Café.", "¿Felicidad? Café.", "¿Café? Café."],
    en: ["Good day? Coffee.", "Bad day? Coffee.", "Stressed? Coffee.", "Happy? Coffee.", "Coffee? Coffee."]
  },
  // Texto grande que se ilumina al bajar. Solo describe lo que se ve en sus fotos.
  manifiesto: {
    es: "Una barra de madera, lámparas de mimbre, un rincón verde con cojines y una pared que lo tiene claro: pase lo que pase, café.",
    en: "A wooden bar, wicker lamps, a green corner full of cushions and a wall that knows the answer: whatever happens, coffee."
  },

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

  // Carta propuesta (nombres y descripciones sugeridos a partir de su Instagram). Confirmar con el café y poner precios reales.
  carta: [
    {
      id: "cafes", foto: "",
      nombre: { es: "Cafés", en: "Coffee" },
      items: [
        { nombre: { es: "Café cubano", en: "Cuban coffee" }, desc: { es: "Corto, intenso y con su espumita de azúcar batida.", en: "Short, intense, topped with whipped sugar foam." }, precio: "[PRECIO]", receta: ["azucar", "espresso"] },
        { nombre: { es: "Cortadito", en: "Cortadito" }, desc: { es: "Espresso con un chorrito de leche caliente.", en: "Espresso cut with a splash of hot milk." }, precio: "[PRECIO]", receta: ["espresso", "leche"] },
        { nombre: { es: "Café con leche", en: "Café con leche" }, desc: { es: "Mitad café, mitad leche espumosa. El de cada mañana.", en: "Half coffee, half frothy milk. The morning classic." }, precio: "[PRECIO]", receta: ["espresso", "leche", "leche"] },
        { nombre: { es: "Capuchino", en: "Cappuccino" }, desc: { es: "Espresso, leche vaporizada y espuma cremosa con arte latte.", en: "Espresso, steamed milk and creamy foam with latte art." }, precio: "[PRECIO]", receta: ["espresso", "leche", "espuma"] },
        { nombre: { es: "Café bombón", en: "Café bombón" }, desc: { es: "Leche condensada y espresso en dos capas. Dulce y fuerte.", en: "Condensed milk and espresso in two layers. Sweet and strong." }, precio: "[PRECIO]", receta: ["condensada", "espresso"] },
        { nombre: { es: "Café frío", en: "Iced coffee" }, desc: { es: "Espresso sobre hielo, para los días de calor.", en: "Espresso over ice, for hot days." }, precio: "[PRECIO]", receta: ["hielo", "espresso", "espresso"] }
      ]
    },
    {
      id: "dulces", foto: "assets/img/croissants.jpg",
      nombre: { es: "Croissants y dulces", en: "Croissants & sweets" },
      items: [
        { nombre: { es: "Croissant de jamón y queso", en: "Ham and cheese croissant" }, desc: { es: "Hojaldre dorado, jamón y queso fundido.", en: "Golden puff pastry, ham and melted cheese." }, precio: "[PRECIO]" },
        { nombre: { es: "Croissant", en: "Croissant" }, desc: { es: "De mantequilla, crujiente por fuera y tierno por dentro.", en: "Butter croissant, crisp outside, soft inside." }, precio: "[PRECIO]" },
        { nombre: { es: "Pastelito de guayaba", en: "Guava pastry" }, desc: { es: "Hojaldre crujiente relleno de guayaba.", en: "Flaky pastry filled with guava." }, precio: "[PRECIO]" },
        { nombre: { es: "Flan", en: "Flan" }, desc: { es: "Flan de huevo casero con caramelo.", en: "Homemade egg flan with caramel." }, precio: "[PRECIO]" },
        { nombre: { es: "Cake del día", en: "Cake of the day" }, desc: { es: "Pregunta en la barra cuál tenemos hoy.", en: "Ask at the bar which one we have today." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "gastronomia", foto: "assets/img/plato.jpg",
      nombre: { es: "Gastronomía", en: "Food" },
      items: [
        { nombre: { es: "Hamburguesa de la casa", en: "House burger" }, desc: { es: "Carne a la plancha, queso fundido, lechuga y tomate. Con papas.", en: "Grilled beef, melted cheese, lettuce and tomato. With fries." }, precio: "[PRECIO]" },
        { nombre: { es: "Papas de la casa", en: "House fries" }, desc: { es: "Papas fritas con bacon, salsa de queso y salsa de tomate.", en: "Fries with bacon, cheese sauce and tomato sauce." }, precio: "[PRECIO]" },
        { nombre: { es: "Sándwich cubano", en: "Cuban sandwich" }, desc: { es: "Jamón, queso, pierna asada y pepinillo en pan tostado.", en: "Ham, cheese, roast pork and pickles on toasted bread." }, precio: "[PRECIO]" },
        { nombre: { es: "Pan con tortilla", en: "Omelette sandwich" }, desc: { es: "Pan del día con tortilla recién hecha.", en: "Fresh bread with a just-made omelette." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "bebidas", foto: "assets/img/rincon-verde.jpg",
      nombre: { es: "Bebidas", en: "Drinks" },
      items: [
        { nombre: { es: "Batido", en: "Milkshake" }, desc: { es: "De mango, fruta bomba o guayaba, según la temporada.", en: "Mango, papaya or guava, depending on the season." }, precio: "[PRECIO]" },
        { nombre: { es: "Jugo natural", en: "Fresh juice" }, desc: { es: "Recién hecho, con la fruta del día.", en: "Freshly made with the fruit of the day." }, precio: "[PRECIO]" },
        { nombre: { es: "Refresco o agua", en: "Soda or water" }, desc: { es: "Bien fríos.", en: "Ice cold." }, precio: "[PRECIO]" }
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
    { palabra: "Barra", titulo: { es: "La barra", en: "The bar" }, texto: { es: "Madera, lámparas de mimbre y el sonido de la cafetera. Aquí empieza el día.", en: "Wood, wicker lamps and the sound of the coffee machine. This is where the day starts." }, img: "assets/img/barra.jpg" },
    { palabra: "Pared", titulo: { es: "El rincón verde", en: "The green corner" }, texto: { es: "Cojines, plantas y nuestra pared: día bueno, día malo… siempre café.", en: "Cushions, plants and our wall: good day, bad day… always coffee." }, img: "assets/img/rincon-verde.jpg" }
  ],

  // "Un día en EME": un solo recorrido de fotos reales (sin renders 3D)
  recorrido: [
    { titulo: { es: "Tu café, como te gusta", en: "Your coffee, your way" }, texto: { es: "Cubano, cortadito o capuchino con arte latte. Taza a taza, al momento.", en: "Cuban, cortadito or a cappuccino with latte art. Cup by cup, made to order." }, img: "assets/img/capuchino.jpg", hora: "8:30 am" },
    { titulo: { es: "Croissants recién horneados", en: "Freshly baked croissants" }, texto: { es: "Dorados por fuera, tiernos por dentro. Solos o con jamón y queso.", en: "Golden outside, soft inside. Plain or with ham and cheese." }, img: "assets/img/croissants.jpg" },
    { titulo: { es: "Cocina hasta medianoche", en: "Kitchen until midnight" }, texto: { es: "Hamburguesas, papas de la casa y platos para compartir.", en: "Burgers, house fries and dishes to share." }, img: "assets/img/plato.jpg" },
    { titulo: { es: "El rincón verde", en: "The green corner" }, texto: { es: "Cojines, plantas y nuestra pared. Quédate lo que quieras.", en: "Cushions, plants and our wall. Stay as long as you like." }, img: "assets/img/rincon-verde.jpg", hora: "12:00 am" }
  ],

  // "Del grano a tu mesa": los pasos con foto (diseño anterior). render: imagen PNG con fondo transparente (opcional) que flota sobre la escena. img vacía = hueco gris.
  pasos: [
    { palabra: "Café", titulo: { es: "Tu café, como te gusta", en: "Your coffee, your way" }, texto: { es: "Cubano, cortadito o capuchino con arte latte. Lo preparamos al momento, taza a taza.", en: "Cuban, cortadito or a cappuccino with latte art. Made to order, cup by cup." }, img: "assets/img/capuchino.jpg", render: "assets/img/grano-explosion.webp" },
    { palabra: "Horno", titulo: { es: "Croissants recién horneados", en: "Freshly baked croissants" }, texto: { es: "Dorados por fuera y tiernos por dentro. Solos o con jamón y queso, para acompañar tu café.", en: "Golden outside, soft inside. Plain or with ham and cheese, to go with your coffee." }, img: "assets/img/croissants.jpg", render: "assets/img/render-croissant-s.webp" },
    { palabra: "Cocina", titulo: { es: "Cocina hasta medianoche", en: "Kitchen until midnight" }, texto: { es: "Hamburguesas, papas de la casa y platos para compartir, de 8:30 am a 12:00 am.", en: "Burgers, house fries and dishes to share, from 8:30 am to midnight." }, img: "assets/img/plato.jpg", render: "assets/img/render-hamburguesa-s.webp" }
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
