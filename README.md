# emecafeX

> Repositorio privado · Solvidx.

Web de **EME Café** hecha por [Solvidx](https://solvidx.com): carta, horario con estado "abierto ahora", galería, cómo llegar, reservas por WhatsApp y página de enlaces para la bio de Instagram (`/enlaces/`).

Web estática: HTML, CSS y JavaScript sin dependencias ni paso de compilación. Carga rápido con conexiones lentas.

## Estructura

```
index.html          Web principal (una página)
enlaces/index.html  Página de enlaces para la bio de Instagram
data/cafe.js        TODOS los datos del café: textos, carta, horario, contacto, fotos
css/styles.css      Estilos
js/app.js           Lógica: idioma ES/EN, carta por pestañas, horario, reservas por WhatsApp
assets/             Favicon y fotos (assets/img/)
robots.txt, _headers, vercel.json   noindex mientras sea una propuesta
```

## Editar el contenido

Todo se cambia en `data/cafe.js`. Rellena los `[CAMPOS]`, el número de WhatsApp (solo dígitos, con código de país) y la carta real.

## Ver en local

Abre `index.html` en el navegador, o con un servidor simple:

```
npx serve .
```

## Publicar en un subdominio de solvidx.com

1. Crea un proyecto en Cloudflare Pages, Vercel o Netlify conectado a este repo. Sin comando de build; carpeta de salida: la raíz (`/`).
2. Añade el dominio personalizado `emecafe.solvidx.com` en ese proyecto.
3. En GoDaddy (DNS de solvidx.com) añade el registro que te indique la plataforma, normalmente:
   `CNAME  emecafe  →  <tu-proyecto>.pages.dev` (o `cname.vercel-dns.com`, o `<sitio>.netlify.app`).
4. Espera a que se emita el certificado HTTPS.

## Cuando el café la apruebe

- Quitar `<meta name="robots" content="noindex, nofollow">` de `index.html` y `enlaces/index.html`.
- `robots.txt` → `Allow: /`, y quitar `X-Robots-Tag` de `_headers` / `vercel.json`.
- Pasar a su propio dominio si lo quieren.

## Licencia

Software propietario. Todos los derechos reservados. Ver [LICENSE](LICENSE).
