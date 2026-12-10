# Picadas Pergamino — propuesta de web (no oficial)

Sitio estático en HTML, CSS y JS puros (sin frameworks), basado en el diseño de BARFood. Datos tomados del perfil público de Instagram @picadaspergamino. No usa D1 ni otro servicio por ahora.

## Fotos
Todas son de Unsplash (licencia libre). Cada foto se busca primero en `assets/fotos/` y, si no está, se carga de internet. Para guardarlas y armar un único HTML sin conexión (Node 18+):

    node armar-html-completo.mjs

Para usar fotos propias, guardalas en `assets/fotos/` con el mismo nombre (`hero.jpg`, `premium.jpg`, `estandar.jpg`, etc.). Fuentes: Google Fonts (necesita internet).

## Look fotorrealista
- Logo: el original de Picadas Pergamino (`assets/logo.png`, fondo transparente; `assets/favicon.png` para la pestaña).
- Capa de CSS al final de `styles.css` (mesa de nogal, grano de película, sombras por capas, gradación de fotos). Para sacarla, borrar desde el comentario "CAPA FOTORREALISTA".
- Fotos: `FOTOS-IA-PROMPTS.md` tiene los prompts y los nombres de archivo exactos para `assets/fotos/`.

## Qué editar (`script.js`)
- `CONFIG.whatsappNumber`: 5492477699604 (tomado de los flyers; confirmar).
- `PRODUCTS`: picadas y descripciones. Los precios no se publican: "Precio a confirmar".
- `CALC`: gramos por persona de la calculadora. Son valores de ejemplo.
- Colores: variables `:root` en `styles.css`.

## Desplegar (GitHub → Cloudflare Workers)
1. Subir a un repo de GitHub y conectarlo en Cloudflare (Workers & Pages → Import a repository).
2. Deploy: `npx wrangler deploy`. Se publica `public/`.
3. Antes de subir, copiar los archivos: `mkdir -p public && cp index.html styles.css script.js public/ && cp -r assets public/`
