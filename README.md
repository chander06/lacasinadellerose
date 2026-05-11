# La Casina delle Rose

Sito vetrina per **La Casina delle Rose**, ristorante a Genzano di Roma (Castelli Romani).

Statico · HTML / CSS / JS · pronto per Cloudflare Pages o GitHub Pages.

## Struttura

```
.
├── index.html         # markup + SEO + JSON-LD (Restaurant schema)
├── styles.css         # editorial / minimal styles
├── script.js          # nav, reveal, tabs, i18n, form, map, status
├── robots.txt         # crawler rules
├── sitemap.xml        # sitemap with hreflang + image
├── site.webmanifest   # PWA manifest
├── favicon.svg        # site icon
├── _headers           # Cloudflare Pages security + caching
└── README.md
```

## Deploy

### Cloudflare Pages (consigliato)

1. Spingi questa cartella su un repo GitHub.
2. Su Cloudflare → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Seleziona il repo. **Build command**: lascia vuoto. **Output directory**: `/` (root).
4. Aggiungi il dominio `lacasinadellerose.it` da **Custom domains** (Cloudflare gestisce DNS + SSL automaticamente).
5. Il file `_headers` viene applicato automaticamente.

### GitHub Pages

1. **Settings → Pages → Source**: `main` branch, `/` root.
2. Aggiungi un `CNAME` per il dominio se vuoi.

## Personalizzazioni rapide

- **Indirizzo / telefono / email**: cerca `Via delle Rose`, `+39 06 0000000`, `info@lacasinadellerose.it` in `index.html` e sostituisci.
- **Orari**: aggiorna `openingHoursSpecification` (JSON-LD), il blocco `Orari` in hero e footer, e la logica `lunch/dinner` in `script.js`.
- **Menu**: cambia le `<article class="dish">` dentro `.menu__panels`.
- **Lingua**: il toggle IT/EN usa l'oggetto `i18n` in `script.js`. Aggiungi chiavi e usa `data-i18n="key"` nell'HTML.
- **Immagini**: tutti i placeholder (`<figure class="placeholder">`) attendono foto reali. Sostituisci con `<img>` mantenendo l'`aspect-ratio`.
- **Mappa**: la card carica una mappa OpenStreetMap on-click. Per Google Maps, sostituisci `iframe.src` in `script.js`.
- **og-image.jpg**: aggiungi un'immagine 1200×630 nella root prima del lancio.

## SEO check

- ✅ Title + description + keywords
- ✅ Canonical + hreflang (it / en / x-default)
- ✅ Open Graph + Twitter cards
- ✅ JSON-LD `Restaurant` + `WebSite` con `ReserveAction`
- ✅ Geo meta (`geo.region`, `geo.position`, `ICBM`)
- ✅ Sitemap XML con `image:image` e `xhtml:link` alternates
- ✅ `robots.txt` con regole per Googlebot, Bingbot, AI crawlers
- ✅ PWA manifest + favicon SVG
- ✅ Security headers via `_headers`

Prima del lancio: registra il sito su **Google Search Console** e invia `sitemap.xml`.
