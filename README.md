# Iglesia Elim — página web

Página de la Iglesia Pentecostal Elim, Quemado de Güines, Villa Clara, Cuba.
Página oficial: https://iglesiaelimcuba.com/ (Cloudflare Pages, proyecto
«iglesia-elim»; www redirige al raíz). Vista previa espejo:
https://leoguajiro.github.io/iglesia-elim/ (GitHub Pages, mismo contenido;
canonical/og/sitemap apuntan al dominio oficial).

## Archivos

- `index.html` — página principal (Nosotros, Pastores, Servicios, Eventos,
  Recuerdos, Ministerios, Donar, Transparencia, Contacto).
- `eventos.html` — todos los eventos con sus fotos y lightbox.
- `eventos.js` — **el único lugar donde se añaden eventos** (ver abajo).
- `estilos.css` — estilos compartidos por las tres páginas.
- `comun.js` — comportamiento compartido (menú, tema, próximo servicio,
  eventos, lightbox, versículo, donaciones en vista previa).
- `idioma.js` — traducción ES/EN (español por defecto, botones ES | EN,
  también `?lang=en` / `?lang=es` en la dirección).
- `assets/` — fotos JPG. `favicon.svg`, `robots.txt`, `sitemap.xml`, `404.html`.

## Añadir un evento

1. Sube las fotos a `assets/` (JPG, lado mayor ≈1080 px, calidad ~80,
   ideal <150 KB cada una; nombres sin espacios ni acentos).
2. En `eventos.js`, copia un bloque `{...}`, pégalo al principio de la lista
   y cambia `id` (sin espacios), `titulo`, `fecha`, `lugar`, `descripcion`,
   `portada` y `fotos`. Si no sabes la fecha, déjala en `""` y no se muestra.
3. Añade al diccionario de `idioma.js` el título, la descripción y cada
   caption nuevos (regla de idioma, abajo).
4. Publica (abajo) y verifica en vivo la tarjeta en la principal y el bloque
   en `eventos.html#tu-id`.

## Regla de idioma (obligatoria)

Todo texto visible nuevo en español necesita su entrada en el diccionario
`DICT` de `idioma.js`, con el texto **exacto** tal como sale en la página
(incluye `alt`, `placeholder`, `aria-label`, títulos y captions de eventos).
Si cambias un texto en español, cambia también su llave en el diccionario.
El nombre del donante nunca se traduce. Comprobación rápida: abre la página,
pulsa EN y busca textos que sigan en español (nombres propios y la dirección
se quedan igual a propósito).

## Fotos: pendiente WebP

Las fotos hoy son JPG. Generar versiones WebP 480/960 con `srcset` ahorraría
peso, pero la vía de publicación actual (snapshot de texto UTF-8 y la API de
archivos) **corrompe los binarios** (probado el 2026-12-12: un WebP de
31.706 bytes llegó como 47.659 bytes, hash distinto; la prueba se borró).
Para subir WebP hay que hacerlo desde la web de GitHub (subida manual de
archivos) o con un push git autenticado. Hasta entonces: JPG optimizados,
`loading="lazy"` y `aspect-ratio` para que la página no salte.

## Publicar

- Texto (HTML/CSS/JS/MD/SVG/TXT/XML): snapshot-push del conector GitHub,
  commits en español, y verificar en vivo con `curl` que responde 200.
- Binarios (fotos nuevas): subida manual por la web de GitHub (ver arriba).
- Dominio oficial conectado el 2026-12-12: `canonical`, `og:url`,
  `og:image`, `twitter:image`, JSON-LD, `robots.txt` y `sitemap.xml`
  apuntan a iglesiaelimcuba.com. Al publicar cambios de texto, desplegar
  también en Cloudflare Pages (direct upload) para que oficial y previa
  no se desincronicen.

## Donaciones: VISTA PREVIA, no se cobra nada

La sección Donar es solo una maqueta honesta: el botón dice «Probar vista
previa — no se cobra» y no hay Stripe, Donorbox, Zelle ni claves en el repo.
**Antes de cobrar de verdad hay que decidir y dejar por escrito:**

1. **Receptor legal del dinero** (¿qué persona o entidad recibe?, ¿en qué
   país?, ¿cuenta separada solo para esto?). Sin esto no se activa nada.
2. Si las donaciones serían **deducibles de impuestos** o no, y qué texto
   exacto se promete en la página (hoy no se promete deducibilidad).
3. **Descriptor** que verá el donante en su estado de cuenta.
4. **Comisiones** del procesador y quién las absorbe.
5. **Vía para que la ayuda llegue a Cuba** y cómo se documenta.
6. Recibos automáticos, portal para cancelar donaciones mensuales,
   política de reembolsos, páginas de privacidad y términos, correo de
   soporte en EE. UU., y antifraude (Radar/3-D Secure si es Stripe).
7. Arquitectura: **Payment Links** (simple, sin servidor; menos control del
   monto/proyecto) vs **Worker + Checkout** (control total de proyecto,
   monto y mensual; hay que mantener el Worker y sus claves fuera del repo).
   El botón actual no debe fingir un cobro en ningún caso intermedio.

## Checklist antes de dar por bueno un cambio

- [ ] Se ve bien en móvil 360 px (sin desborde) y en escritorio.
- [ ] Sin JavaScript el contenido se lee (eventos muestran aviso útil).
- [ ] EN sin textos en español olvidados; ES por defecto; tema día por defecto.
- [ ] Donaciones siguen en vista previa, sin cobro y sin Zelle.
- [ ] Publicado en GitHub y verificado en vivo (200 en index/eventos/assets).
