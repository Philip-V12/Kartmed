(function () {
  /* header state */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a') && window.innerWidth <= 900) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  }

  /* scroll reveal for below-the-fold blocks */
  const items = document.querySelectorAll('.reveal-on');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  } else items.forEach((i) => i.classList.add('in'));

  /* product feature tabs + image stage */
  document.querySelectorAll('.product').forEach((prod) => {
    const stage = prod.querySelector('.stage');
    const img = stage && stage.querySelector('img');
    const tabs = prod.querySelectorAll('.tab');
    const thumbs = prod.querySelectorAll('.thumbs button');

    function setImage(src, bg, alt) {
      if (!img || img.getAttribute('src') === src) return;
      img.classList.add('is-out');
      setTimeout(() => {
        img.src = src; if (alt) img.alt = alt;
        stage.style.setProperty('--stage-bg', bg);
        img.onload = () => img.classList.remove('is-out');
        setTimeout(() => img.classList.remove('is-out'), 400);
      }, 280);
      thumbs.forEach((t) => t.setAttribute('aria-current', t.dataset.src === src));
    }

    function open(tab) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-expanded', on);
        document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-open', on);
      });
      if (tab.dataset.src) setImage(tab.dataset.src, tab.dataset.bg, tab.dataset.alt);
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => open(t));
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); n.focus(); open(n); }
      });
    });
    thumbs.forEach((t) => t.addEventListener('click', () => setImage(t.dataset.src, t.dataset.bg, t.dataset.alt)));
    if (tabs[0]) open(tabs[0]);
  });

  /* active sub-nav chip on products page */
  const chips = document.querySelectorAll('.subnav a[href^="#"]');
  if (chips.length && 'IntersectionObserver' in window) {
    const map = new Map();
    chips.forEach((c) => { const s = document.querySelector(c.getAttribute('href')); if (s) map.set(s, c); });
    const io2 = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { chips.forEach((c) => c.classList.remove('is-active')); map.get(e.target).classList.add('is-active'); }
    }), { rootMargin: '-35% 0px -55% 0px' });
    map.forEach((_, s) => io2.observe(s));
  }

  /* contact form: validates, then opens WhatsApp with the enquiry pre-filled */
  const form = document.getElementById('enquiry');
  if (form) {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category'); const prodName = params.get('product');
    if (cat) form.elements.category.value = cat;
    if (prodName) form.elements.message.value = 'I would like to enquire about the ' + prodName + '.\n\n';
    if (params.get('message')) form.elements.message.value = params.get('message');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll('.field').forEach((f) => {
        const el = f.querySelector('input,select,textarea'); if (!el) return;
        let valid = el.value.trim() !== '';
        if (el.type === 'email') valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim());
        if (el.name === 'phone') valid = /^\+?[0-9\s\-()]{7,}$/.test(el.value.trim());
        f.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { const first = form.querySelector('.invalid input,.invalid select,.invalid textarea'); if (first) first.focus(); return; }
      const v = (n) => form.elements[n].value.trim();
      const text = `New enquiry — Kartmed website\nName: ${v('name')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nCategory: ${form.elements.category.selectedOptions[0].text}\n\n${v('message')}`;
      window.open('https://wa.me/971529521810?text=' + encodeURIComponent(text), '_blank', 'noopener');
      form.querySelector('.form-ok').classList.add('show');
    });
    form.querySelectorAll('input,select,textarea').forEach((el) => el.addEventListener('input', () => el.closest('.field').classList.remove('invalid')));
  }
})();
/* temporary Christmas theme, ends 20 Jan 2027 (India time): delete this line and the christmas folder to remove it */ if (Date.now() < Date.parse('2027-01-21T00:00:00+05:30')) window.addEventListener('load', () => document.head.append(Object.assign(document.createElement('script'), { src: 'christmas/theme.js' })));
