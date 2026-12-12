# Iglesia Elim — página web

Página de la Iglesia Pentecostal Elim, Quemado de Güines, Villa Clara, Cuba.
Página oficial: https://iglesiaelimcuba.com/ (Cloudflare Pages, proyecto
«iglesia-elim-cuba», conectado a este repo: cada push a main despliega solo; www redirige al raíz). Vista previa espejo:
https://leoguajiro.github.io/iglesia-elim/ (GitHub Pages, mismo contenido;
canonical/og/sitemap apuntan al dominio oficial).

## Archivos

- `index.html` — página principal (Nosotros, Pastores, Servicios, Eventos,
  Recuerdos, Ministerios, Donar, Transparencia, Contacto).
- `eventos.html` — todos los eventos con sus fotos y lightbox.
- `eventos.js` — **el único lugar donde se añaden eventos** (ver abajo).
- `estilos.css` — estilos compartidos por las tres páginas.
- `comun.js` — comportamiento compartido (menú, tema, próximo servicio,
  eventos, lightbox, versículo, donaciones reales con Stripe).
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
  apuntan a iglesiaelimcuba.com. Cloudflare Pages («iglesia-elim-cuba»)
  está conectado a este repo: publicar en GitHub despliega solo en el
  dominio oficial, sin subidas manuales.

## Donaciones: reales, con Stripe Payment Links

Activadas por decisión de Leonardo el 2026-12-12. Sin vista previa, sin
Zelle, sin Donorbox y sin claves secretas en el repo: solo enlaces públicos
de pago de Stripe en `comun.js` (`STRIPE_LINK_UNICA` y
`STRIPE_LINKS_MENSUAL`).

- **Única** (monto libre, mínimo $5):
  https://donate.stripe.com/00wcN52xxdYYepdafu7IY00
- **Mensual $10**: https://buy.stripe.com/9B6aEX3BBf324OD73i7IY02
- **Mensual $25**: https://donate.stripe.com/6oU9ATegfcUU4OD87m7IY01
- **Mensual $50**: https://buy.stripe.com/7sYfZh2xx1cc1Cr73i7IY03
- **Mensual $100**: https://buy.stripe.com/dRm8wPegf8EEa8X0EU7IY04
- **Mensual**: cada monto ($10 / $25 / $50 / $100) lleva a su propio
  enlace; un monto personalizado distinto usa el de $25, y el texto bajo
  el botón dice que en la página de pago se confirma el monto final.

Datos que la página declara con honestidad (ES/EN): el dinero se recibe en
una cuenta en Estados Unidos administrada por Leonardo Bernal en apoyo a la
Iglesia Pentecostal Elim de Quemado de Güines, Cuba; descriptor en el estado
de cuenta **IGLESIA ELIM CUBA**; por ahora **no deducible de impuestos** en
EE. UU.; pago procesado por Stripe (tarjeta, Apple Pay, Google Pay) con
recibo por correo; la mensual se cancela escribiendo a
elimiglesiapentecostal@gmail.com; el nombre del donante no se publica, pero
el procesador y el administrador ven los datos del pago. Los enlaces de
Stripe llevan campos opcionales de Nombre y Proyecto. Registro de entradas
y envíos a Cuba: lo lleva Muse para impuestos y transparencia; el resumen
mensual de la página solo se rellena con datos reales.

## Checklist antes de dar por bueno un cambio

- [ ] Se ve bien en móvil 360 px (sin desborde) y en escritorio.
- [ ] Sin JavaScript el contenido se lee (eventos muestran aviso útil).
- [ ] EN sin textos en español olvidados; ES por defecto; tema día por defecto.
- [ ] Donaciones reales con Stripe: enlaces vigentes en `comun.js`, textos honestos ES/EN, sin Zelle ni claves en el repo.
- [ ] Publicado en GitHub y verificado en vivo (200 en index/eventos/assets).


## Caché (importante)
Los includes de `estilos.css`, `idioma.js`, `comun.js` y `eventos.js` llevan versión (`?v=20261212-2`). En cada publicación que toque CSS o JS, sube la versión en `index.html` y `eventos.html`; si no, los teléfonos pueden quedarse con archivos viejos en caché (traducción a medias, botón de donar sin navegar).
