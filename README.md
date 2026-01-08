# Cafenea cu Poezie - Website

Site static pentru cafenea, gata pentru deploy pe Netlify.

## 📁 Structura proiectului

```
/
├── index.html          # Pagina principală cu toate secțiunile
├── about.html          # Pagina Despre noi
├── menu.html           # Meniu complet cu navigare sticky
├── contact.html        # Pagina de contact cu formular Netlify
├── thank-you.html      # Pagina de mulțumire după trimitere formular
├── assets/
│   ├── css/
│   │   └── styles.css  # Toate stilurile cu CSS variables
│   ├── js/
│   │   └── script.js   # Toate funcționalitățile JS
│   └── img/            # Folder pentru imagini
└── README.md
```

## ✨ Funcționalități implementate

### Home (index.html)
- ✅ Hero îmbunătățit cu subtitlu poetic și CTAs
- ✅ Secțiune "Descoperă experiența" cu 3 carduri
- ✅ **Recomandări din meniu** - carusel cu 8 produse + modal pentru detalii
- ✅ **Poezia zilei** - rotație automată bazată pe dată + localStorage
- ✅ **Evenimente** - 3 carduri cu evenimente
- ✅ **Galerie** - grid de imagini cu lightbox (navigare prev/next, ESC)
- ✅ **Program & Locație** - cu Google Maps embed (placeholder)

### About (about.html)
- ✅ Hero image
- ✅ Secțiune "Povestea noastră"
- ✅ Secțiune "Ce ne definește" cu 3 carduri

### Menu (menu.html)
- ✅ Navigare sticky cu categorii
- ✅ Badge-uri "Nou" și "Recomandat"
- ✅ Layout premium cu prețuri aliniate

### Contact (contact.html)
- ✅ Formular Netlify (data-netlify="true")
- ✅ Honeypot pentru spam protection
- ✅ Link-uri click-to-call și mailto cu iconițe SVG
- ✅ Redirect către thank-you.html

### Styling & UX
- ✅ CSS Variables pentru consistență
- ✅ Animații reveal on scroll (IntersectionObserver)
- ✅ Respectă prefers-reduced-motion
- ✅ Focus-visible pentru accesibilitate
- ✅ Hover states elegante
- ✅ Responsive complet (mobile, tablet, desktop)

### JavaScript
- ✅ Reveal animations cu IntersectionObserver
- ✅ Carousel scroll-snap cu prev/next
- ✅ Modal accesibil (focus trap, ESC, click outside)
- ✅ Lightbox galerie (prev/next, ESC, arrow keys)
- ✅ Poezia zilei cu seed pe dată + localStorage
- ✅ Smooth scroll pentru anchor links
- ✅ Menu sticky nav cu active state

### SEO
- ✅ Meta tags per pagină
- ✅ Open Graph tags
- ✅ JSON-LD structured data (LocalBusiness)
- ✅ Favicon placeholder

## 🖼️ Imagini necesare

Adaugă următoarele imagini în folderul `assets/img/`:

### Home page
- `cafea-specialitate.jpg` (400x220)
- `atmosfera-linistita.jpg` (400x220)
- `poezie-cultura.jpg` (400x220)

### Recomandări (carousel)
- `espresso.jpg` (400x200)
- `cappuccino.jpg` (400x200)
- `flat-white.jpg` (400x200)
- `cold-brew.jpg` (400x200)
- `v60.jpg` (400x200)
- `croissant.jpg` (400x200)
- `prajitura.jpg` (400x200)
- `iced-latte.jpg` (400x200)

### Galerie
- `galerie-1.jpg` până la `galerie-9.jpg` (400x400 sau pătrat)

### About
- `about-hero.jpg` (1200x400)

**Notă:** Toate imaginile au `loading="lazy"` și dimensiuni width/height pentru a reduce layout shift.

## 🔧 Configurare pentru Netlify

### 1. Formular de contact
Formularul este deja configurat cu:
- `data-netlify="true"`
- `data-netlify-honeypot="bot-field"`
- `action="/thank-you.html"`

După deploy, Netlify va detecta automat formularul. Poți vedea submisiile în Netlify Dashboard > Forms.

### 2. Google Maps
În `index.html`, secțiunea `#locatie`, înlocuiește `src`-ul iframe-ului cu linkul real de la Google Maps:

```html
<!-- TODO: Înlocuiește src-ul iframe-ului de mai jos cu linkul real -->
<iframe src="LINK_TAU_GOOGLE_MAPS_EMBED" ...>
```

### 3. JSON-LD LocalBusiness
În `index.html`, actualizează datele din JSON-LD:
- `streetAddress`
- `telephone`
- `email`

## 🚀 Deploy pe Netlify

1. Push codul pe GitHub/GitLab/Bitbucket
2. Conectează repository-ul în Netlify
3. Netlify va detecta automat site-ul static
4. Form-ul va funcționa automat după deploy

**Build settings:** Nu sunt necesare (site static)

## 📝 Note importante

- Toate link-urile funcționează
- Site-ul este 100% static (HTML/CSS/JS)
- Fără dependențe externe (doar Google Fonts)
- Compatibil cu toate browserele moderne
- Accesibil (ARIA, focus-visible, keyboard navigation)
- Performant (lazy loading, optimizări CSS)

## 🎨 Paleta de culori

Definită în CSS variables:
- `--bg`: #F7F3EE (crem)
- `--primary`: #7A5A3C (maro cafea)
- `--text`: #2B2B2B (text întunecat)
- `--muted`: #DCC9B6 (bej)

## 📱 Responsive breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

**Gata pentru deploy!** 🎉
