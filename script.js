/* ===========================================================
   La Casina delle Rose — site script
   - sticky nav state
   - mobile menu
   - scroll-reveal
   - menu tabs
   - language toggle (IT/EN)
   - reservation form (mock submit + mailto fallback)
   - map lazy load
   - open/closed status
   =========================================================== */

(() => {
  'use strict';

  /* ---------- year ---------- */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- nav: stuck on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 24);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    });
    // close on link click
    nav.querySelectorAll('.nav__links a').forEach(a =>
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuBtn.classList.remove('is-open');
      })
    );
  }

  /* ---------- scroll reveal ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  /* ---------- menu tabs ---------- */
  const tabs = document.querySelectorAll('.menu__tab');
  const panels = document.querySelectorAll('.menu__panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle('is-on', t === tab));
      panels.forEach(p => p.classList.toggle('is-on', p.dataset.panel === key));
    });
  });

  /* ---------- language toggle ---------- */
  const i18n = {
    it: {
      'nav.story': 'Storia', 'nav.kitchen': 'Cucina', 'nav.menu': 'Menu',
      'nav.garden': 'Giardino', 'nav.contact': 'Contatti', 'nav.book': 'Prenota',
      'hero.sub': 'Cucina romana e dei Castelli, in una casina di pietra affacciata sul Lago di Nemi.',
      'hero.book': 'Prenota un tavolo', 'hero.menu': 'Sfoglia il menu',
      'story.title': 'Una casina, un giardino di rose,<br />il lago a due passi.',
      'story.lede': "Tra Genzano e il Lago di Nemi, in una vecchia casa di pietra che la famiglia coltiva da tre generazioni, le rose hanno dato il nome a tutto il resto.",
      'story.p1': "La cucina nasce dall'orto, dal forno comunale di Genzano e dai vignaioli dei Colli Albani. Pochi piatti, scritti a mano ogni mattina, seguono quello che il giorno porta in cesta — carciofi a febbraio, fragoline di Nemi a maggio, funghi del bosco di Nemi a ottobre.",
      'story.p2': "La sala è piccola — dodici tavoli, candele basse, il giardino oltre la porta-finestra. In estate si mangia sotto il pergolato, all'ombra delle rose antiche che la nonna piantò nel 1968.",
      'kitchen.title': 'Le mani in pasta,<br />gli occhi sul lago.',
      'kitchen.p1.t': 'Il pane è di Genzano.',
      'kitchen.p1.p': "Crosta scura, mollica grande, lievito madre. Il nostro arriva ogni giorno dal forno a legna sotto le mura del paese — l'unico Pane IGP del Lazio.",
      'kitchen.p2.t': "L'orto detta il menu.",
      'kitchen.p2.p': "Carciofi, cicoria, puntarelle, fave dei Castelli. Quello che non viene dall'orto viene da chi conosciamo per nome.",
      'kitchen.p3.t': 'Il vino guarda a sud.',
      'kitchen.p3.p': 'Frascati, Marino, Velletri, Castelli Romani DOC. Una carta corta, fatta camminando per le cantine dei colli.',
      'kitchen.p4.t': 'Le fragoline restano selvatiche.',
      'kitchen.p4.p': 'A maggio arrivano dal bosco di Nemi, piccole come unghie. Le serviamo con panna del Tuscolo, niente di più.',
      'menu.title': 'Carta della settimana',
      'menu.note': 'Cambia ogni mercoledì. Quello che leggi oggi è la carta del 6 — 12 maggio.',
      'menu.tab1': 'Antipasti', 'menu.tab2': 'Primi', 'menu.tab3': 'Secondi', 'menu.tab4': 'Dolci',
      'menu.foot': 'Coperto € 3 · Per intolleranze e allergie chiedete in sala, vi guidiamo noi.',
      'garden.title': 'Il giardino,<br />sotto il pergolato.',
      'garden.note': "Da aprile a settembre si cena fuori, sotto le rose antiche del 1968. Privatizzabile per matrimoni, cene aziendali e l'Infiorata di giugno.",
      'book.title': 'Un tavolo<br />tra le rose.',
      'book.p': 'Confermiamo entro due ore via email o WhatsApp. Per gruppi oltre le sei persone scriveteci direttamente.',
      'form.name': 'Nome e cognome', 'form.date': 'Data', 'form.time': 'Orario',
      'form.guests': 'Persone', 'form.phone': 'Telefono', 'form.email': 'Email',
      'form.note': 'Allergie, occasioni, richieste', 'form.submit': 'Richiedi il tavolo',
      'find.title': 'Tra Genzano e il Lago.',
      'find.where': 'Dove', 'find.when': 'Quando', 'find.how': 'Come', 'find.park': 'Parcheggio',
      'find.directions': 'Apri in Maps ↗',
      'footer.tag': 'Genzano di Roma · dal 1968.'
    },
    en: {
      'nav.story': 'Story', 'nav.kitchen': 'Kitchen', 'nav.menu': 'Menu',
      'nav.garden': 'Garden', 'nav.contact': 'Contact', 'nav.book': 'Book',
      'hero.sub': 'Roman and Castelli cuisine, in a little stone house above Lake Nemi.',
      'hero.book': 'Book a table', 'hero.menu': 'Browse the menu',
      'story.title': 'A little house, a rose garden,<br />the lake two steps away.',
      'story.lede': "Between Genzano and Lake Nemi, in an old stone house the family has kept for three generations, roses gave their name to everything else.",
      'story.p1': "The kitchen begins in the garden, in the wood-fired oven below the town walls, and with the winemakers of the Alban Hills. A short menu, hand-written each morning, follows what the day brings — artichokes in February, wild Nemi strawberries in May, mushrooms from the Nemi forest in October.",
      'story.p2': "The dining room is small — twelve tables, low candles, the garden through the French doors. In summer we serve under the pergola, in the shade of antique roses our grandmother planted in 1968.",
      'kitchen.title': 'Hands in the dough,<br />eyes on the lake.',
      'kitchen.p1.t': 'The bread is from Genzano.',
      'kitchen.p1.p': "Dark crust, open crumb, sourdough. Ours arrives daily from the wood oven below the old walls — the only IGP-protected bread in Lazio.",
      'kitchen.p2.t': 'The garden writes the menu.',
      'kitchen.p2.p': "Artichokes, chicory, puntarelle, broad beans of the Castelli. What isn't from our garden is from someone we know by name.",
      'kitchen.p3.t': 'The wine looks south.',
      'kitchen.p3.p': 'Frascati, Marino, Velletri, Castelli Romani DOC. A short list, built by walking the cellars of the hills.',
      'kitchen.p4.t': 'The strawberries stay wild.',
      'kitchen.p4.p': 'In May they come from the Nemi forest, small as fingernails. We serve them with Tuscolo cream — nothing more.',
      'menu.title': 'This week\u2019s carta',
      'menu.note': 'Changes every Wednesday. What you read today runs May 6 — 12.',
      'menu.tab1': 'Starters', 'menu.tab2': 'Pasta', 'menu.tab3': 'Mains', 'menu.tab4': 'Desserts',
      'menu.foot': 'Cover € 3 · For allergies and intolerances please ask in the room — we\u2019ll guide you.',
      'garden.title': 'The garden,<br />under the pergola.',
      'garden.note': "From April to September we serve outside, under the antique roses of 1968. Available privately for weddings, dinners and the June Infiorata festival.",
      'book.title': 'A table<br />among the roses.',
      'book.p': 'We confirm within two hours by email or WhatsApp. For parties of more than six, please write to us directly.',
      'form.name': 'Full name', 'form.date': 'Date', 'form.time': 'Time',
      'form.guests': 'Guests', 'form.phone': 'Phone', 'form.email': 'Email',
      'form.note': 'Allergies, occasions, requests', 'form.submit': 'Request the table',
      'find.title': 'Between Genzano and the lake.',
      'find.where': 'Where', 'find.when': 'When', 'find.how': 'How', 'find.park': 'Parking',
      'find.directions': 'Open in Maps ↗',
      'footer.tag': 'Genzano di Roma · since 1968.'
    }
  };

  const langBtn = document.getElementById('langToggle');
  const applyLang = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (i18n[lang] && i18n[lang][k]) el.innerHTML = i18n[lang][k];
    });
    langBtn?.querySelectorAll('.lang__opt').forEach(o => {
      o.classList.toggle('is-on', o.dataset.lang === lang);
    });
    try { localStorage.setItem('lcdr.lang', lang); } catch (_) {}
  };
  langBtn?.addEventListener('click', () => {
    const next = document.documentElement.lang === 'it' ? 'en' : 'it';
    applyLang(next);
  });
  // boot lang
  try {
    const saved = localStorage.getItem('lcdr.lang');
    const url = new URL(location.href);
    const qp = url.searchParams.get('lang');
    if (qp === 'en' || qp === 'it') applyLang(qp);
    else if (saved) applyLang(saved);
  } catch (_) {}

  /* ---------- reservation form ---------- */
  const form = document.getElementById('bookForm');
  const msg = document.getElementById('formMsg');
  // set min date = today
  const dateInput = document.getElementById('bk-date');
  if (dateInput) {
    const t = new Date(); t.setHours(0,0,0,0);
    dateInput.min = t.toISOString().slice(0, 10);
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    if (!data.name || !data.date || !data.time || !data.guests || !data.phone || !data.email) {
      msg.textContent = document.documentElement.lang === 'en'
        ? 'Please complete every required field.'
        : 'Per favore, compila tutti i campi richiesti.';
      return;
    }
    msg.textContent = document.documentElement.lang === 'en'
      ? 'Thank you — we\u2019ll confirm within two hours.'
      : 'Grazie — confermiamo entro due ore.';
    form.reset();

    // open mailto as a useful fallback while no backend is wired up
    const subject = encodeURIComponent('Prenotazione · ' + data.name);
    const body = encodeURIComponent(
      `Nome: ${data.name}\nData: ${data.date}\nOrario: ${data.time}\n` +
      `Persone: ${data.guests}\nTelefono: ${data.phone}\nEmail: ${data.email}\n\n` +
      `Note: ${data.note || '—'}`
    );
    setTimeout(() => {
      window.location.href = `mailto:prenotazioni@lacasinadellerose.it?subject=${subject}&body=${body}`;
    }, 600);
  });

  /* ---------- map lazy load ---------- */
  const mapBtn = document.getElementById('mapLoad');
  const mapWrap = document.getElementById('mapWrap');
  mapBtn?.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.openstreetmap.org/export/embed.html?bbox=12.6700%2C41.6900%2C12.7100%2C41.7250&layer=mapnik&marker=41.7068%2C12.6906';
    iframe.title = 'Mappa — La Casina delle Rose, Genzano di Roma';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    mapWrap.innerHTML = '';
    mapWrap.appendChild(iframe);
  });

  /* ---------- open / closed status ---------- */
  const statusEl = document.getElementById('openStatus');
  if (statusEl) {
    const now = new Date();
    const d = now.getDay(); // 0 Sun .. 6 Sat
    const h = now.getHours() + now.getMinutes() / 60;
    // lunch: Wed–Sun (3..0/6), 12.5–15
    const lunch = [3,4,5,6,0].includes(d) && h >= 12.5 && h < 15;
    // dinner: Tue–Sat (2..6), 19.5–23
    const dinner = [2,3,4,5,6].includes(d) && h >= 19.5 && h < 23;
    const lang = document.documentElement.lang;
    if (lunch || dinner) {
      statusEl.textContent = lang === 'en' ? 'Open now' : 'Aperto ora';
    } else if (d === 1) {
      statusEl.textContent = lang === 'en' ? 'Closed Mondays' : 'Lunedì chiusi';
    } else {
      statusEl.textContent = lang === 'en' ? 'Opens this evening' : 'Apriamo stasera';
    }
  }
})();
