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

  // Carta propuesta (nombres y descripciones sugeridos a partir de su Instagram). Confirmar con el café y poner precios reales.
  carta: [
    {
      id: "cafes",
      nombre: { es: "Cafés", en: "Coffee" },
      items: [
        { nombre: { es: "Café cubano", en: "Cuban coffee" }, desc: { es: "Corto, intenso y con su espumita de azúcar batida.", en: "Short, intense, topped with whipped sugar foam." }, precio: "[PRECIO]" },
        { nombre: { es: "Cortadito", en: "Cortadito" }, desc: { es: "Espresso con un chorrito de leche caliente.", en: "Espresso cut with a splash of hot milk." }, precio: "[PRECIO]" },
        { nombre: { es: "Café con leche", en: "Café con leche" }, desc: { es: "Mitad café, mitad leche espumosa. El de cada mañana.", en: "Half coffee, half frothy milk. The morning classic." }, precio: "[PRECIO]" },
        { nombre: { es: "Capuchino", en: "Cappuccino" }, desc: { es: "Espresso, leche vaporizada y espuma cremosa con arte latte.", en: "Espresso, steamed milk and creamy foam with latte art." }, precio: "[PRECIO]" },
        { nombre: { es: "Café bombón", en: "Café bombón" }, desc: { es: "Leche condensada y espresso en dos capas. Dulce y fuerte.", en: "Condensed milk and espresso in two layers. Sweet and strong." }, precio: "[PRECIO]" },
        { nombre: { es: "Café frío", en: "Iced coffee" }, desc: { es: "Espresso sobre hielo, para los días de calor.", en: "Espresso over ice, for hot days." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "dulces",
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
      id: "gastronomia",
      nombre: { es: "Gastronomía", en: "Food" },
      items: [
        { nombre: { es: "Hamburguesa de la casa", en: "House burger" }, desc: { es: "Carne a la plancha, queso fundido, lechuga y tomate. Con papas.", en: "Grilled beef, melted cheese, lettuce and tomato. With fries." }, precio: "[PRECIO]" },
        { nombre: { es: "Papas de la casa", en: "House fries" }, desc: { es: "Papas fritas con bacon, salsa de queso y salsa de tomate.", en: "Fries with bacon, cheese sauce and tomato sauce." }, precio: "[PRECIO]" },
        { nombre: { es: "Sándwich cubano", en: "Cuban sandwich" }, desc: { es: "Jamón, queso, pierna asada y pepinillo en pan tostado.", en: "Ham, cheese, roast pork and pickles on toasted bread." }, precio: "[PRECIO]" },
        { nombre: { es: "Pan con tortilla", en: "Omelette sandwich" }, desc: { es: "Pan del día con tortilla recién hecha.", en: "Fresh bread with a just-made omelette." }, precio: "[PRECIO]" }
      ]
    },
    {
      id: "bebidas",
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

  // "Del grano a tu mesa": los pasos con foto. render: imagen PNG con fondo transparente (opcional) que flota sobre la escena. img vacía = hueco gris.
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

  // Preguntas frecuentes. Solo datos reales; lo que no sepamos va como [PENDIENTE] hasta confirmarlo con el café.
  preguntas: [
    { p: { es: "¿A qué hora abren?", en: "What are your opening hours?" },
      r: { es: "Todos los días de 8:30 am a 12:00 am, fines de semana incluidos.", en: "Every day from 8:30 am to midnight, weekends included." } },
    { p: { es: "¿Cómo reservo una mesa?", en: "How do I book a table?" },
      r: { es: "Escríbenos por WhatsApp o Instagram con el día, la hora y cuántas personas vienen, y te confirmamos.", en: "Message us on WhatsApp or Instagram with the day, time and number of guests, and we'll confirm." } },
    { p: { es: "¿Tienen comida o solo café?", en: "Do you serve food or just coffee?" },
      r: { es: "Cocina hasta medianoche: hamburguesas, sándwich cubano, papas de la casa y más. Lo tienes todo en la carta.", en: "Kitchen until midnight: burgers, Cuban sandwich, house fries and more. It's all on the menu." } },
    { p: { es: "¿Cómo puedo pagar?", en: "How can I pay?" },
      r: { es: "[CONFIRMAR CON EL CAFÉ: efectivo, Transfermóvil, EnZona…]", en: "[CONFIRM WITH THE CAFÉ: cash, Transfermóvil, EnZona…]" } },
    { p: { es: "¿Puedo pagar desde fuera de Cuba?", en: "Can I pay from outside Cuba?" },
      r: { es: "[PENDIENTE: si aceptan pagos desde el extranjero y cómo]", en: "[PENDING: whether they accept payments from abroad, and how]" } }
  ],

  // Su segundo negocio. url vacía = se muestra "Muy pronto".
  mercado: {
    nombre: "[NOMBRE DEL MERCADO]",
    texto: { es: "Del mismo equipo. Lo que te gusta aquí, para llevártelo a casa.", en: "Same team. What you love here, to take home." },
    url: ""
  }
};
