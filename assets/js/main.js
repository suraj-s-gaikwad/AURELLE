/* =========================================================
   AURELLE – main.js
   Data, UI interactions, shopping bag, carousels, forms.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  if (reduced) document.documentElement.classList.add('reduced');

  /* shared namespace */
  const A = (window.AURELLE = window.AURELLE || {});
  A.reduced = reduced;
  A.isMobile = isMobile;
  A.scrollVelocity = 0;

  // Campaign render (1536×1024) – every product shot is an HD crop of this image.
  // For a standalone deploy, copy it to assets/img/ and update this path + index.html.
  const IMG = 'assets/img/hero-hair-accessories.png';
  const px = (id, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const inr = (n) => '₹' + n.toLocaleString('en-IN');

  /* ---------------- PRODUCT DATA (demo) ---------------- */
  const PRODUCTS = [
    { id: 'tortoise-claw', name: 'Tortoiseshell Claw Clip', cat: 'Claw Clips', price: 1290, tag: 'Best Seller',
      crop: [695, 248, 470], alt: { photo: 22469099, alt: 'Claw clip worn in long hair at golden hour' }, glow: 'rgba(196, 120, 50, .35)',
      desc: 'Hand-polished cellulose acetate with a deep amber tortoise pattern and a strong, gentle spring.',
      specs: ['Cellulose acetate', 'Holds thick & medium hair', '10 cm length'] },
    { id: 'pearl-floral', name: 'Pearl Floral Barrette', cat: 'Barrettes', price: 1890, sale: 1590, tag: 'Best Seller',
      crop: [895, 378, 360], alt: { crop: [905, 372, 210] }, glow: 'rgba(248, 236, 214, .28)',
      desc: 'Glass pearls and crystal leaves blooming along a slim gold-tone barrette.',
      specs: ['Glass pearls & crystals', 'Gold-tone alloy', 'French clasp'] },
    { id: 'blush-scrunchie', name: 'Blush Satin Scrunchie', cat: 'Scrunchies', price: 690, tag: 'New',
      crop: [1228, 205, 430], alt: { crop: [1230, 190, 250] }, glow: 'rgba(232, 160, 150, .38)',
      desc: 'Generously gathered satin in a soft blush tone — kind to hair, no creases, no tugging.',
      specs: ['Satin finish', 'Crease-free hold', 'Sleep friendly'] },
    { id: 'gold-bow', name: 'Golden Bow Barrette', cat: 'Hair Bows', price: 1490,
      crop: [1290, 452, 400], alt: { photo: 35001379, alt: 'Woman wearing an ivory satin bow in her hair' }, glow: 'rgba(230, 190, 110, .4)',
      desc: 'A sculpted bow in high-polish gold tone. The modern way to wear a ribbon.',
      specs: ['High-polish gold tone', 'Snap clip', 'Half-up & ponytails'] },
    { id: 'pearl-slide', name: 'Pearl Slide Hair Pin', cat: 'Hair Pins', price: 790, sale: 650,
      crop: [707, 845, 400], alt: { crop: [690, 842, 220] }, glow: 'rgba(250, 240, 222, .3)',
      desc: 'A single row of lustrous glass pearls on a slim gold slide. Wear one, or stack three.',
      specs: ['Glass pearls', 'Gold-tone slide', 'Set-friendly'] },
    { id: 'ivory-flower', name: 'Ivory Flower Clip', cat: 'Hair Clips', price: 990, tag: 'New',
      crop: [588, 580, 350], alt: { crop: [588, 578, 220] }, glow: 'rgba(246, 230, 200, .32)',
      desc: 'Soft-touch ivory petals with a cluster of seed pearls at the heart.',
      specs: ['Matte-satin petals', 'Seed pearl centre', 'Alligator clip'] },
    { id: 'crystal-comb', name: 'Crystal Garden Hair Comb', cat: 'Hair Combs', price: 2490, tag: 'Best Seller',
      crop: [1252, 732, 480], alt: { photo: 9941096, alt: 'Bridal updo finished with a pearl and crystal hair comb' }, glow: 'rgba(225, 205, 170, .35)',
      desc: 'Crystal leaves, pearl buds and a gold-tone comb — made for updos, sangeets and wedding days.',
      specs: ['Crystal & pearl spray', '14 gold-tone teeth', 'Bridal & occasion'] },
    { id: 'ivory-claw', name: 'Ivory Marble Claw Clip', cat: 'Claw Clips', price: 1190,
      crop: [882, 675, 340], alt: { crop: [882, 675, 210] }, glow: 'rgba(240, 225, 200, .3)',
      desc: 'Open-frame claw in creamy marbled acetate. Minimal, light, endlessly wearable.',
      specs: ['Marbled acetate', 'Open-frame design', 'Medium hold'] },
  ];
  A.PRODUCTS = PRODUCTS;

  const cropHTML = (c, alt = '', extra = '') =>
    `<div class="crop spot ${extra}" style="--cx:${c[0]};--cy:${c[1]};--cw:${c[2]}"><img src="${IMG}" alt="${alt}" loading="lazy" decoding="async" /></div>`;

  /* ---------------- PRELOADER DUST ---------------- */
  (function preloaderDust() {
    const c = $('#preloaderDust');
    if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = Math.min(devicePixelRatio, 1.5);
    let w, h, parts = [], raf;
    const resize = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; };
    resize();
    const N = isMobile ? 70 : 150;
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = (0.3 + Math.random() * 0.7) * Math.max(w, h) * 0.6;
      parts.push({ a, r, s: (Math.random() * 1.6 + .4) * dpr, sp: .004 + Math.random() * .01, o: Math.random() });
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.r *= .985; p.a += p.sp;
        if (p.r < 30 * dpr) p.r = Math.max(w, h) * (0.4 + Math.random() * .3);
        const x = w / 2 + Math.cos(p.a) * p.r, y = h / 2 + Math.sin(p.a) * p.r * .8;
        ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(p.o += .02));
        ctx.fillStyle = '#e6c98f';
        ctx.beginPath(); ctx.arc(x, y, p.s, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    A.stopPreloaderDust = () => cancelAnimationFrame(raf);
  })();

  /* ---------------- CURSOR + TRAIL ---------------- */
  if (finePointer && !reduced) {
    document.body.classList.add('has-cursor');
    const cursor = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('#cursorLabel');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    const trail = $('#cursorTrail'), tctx = trail.getContext('2d');
    const dpr = Math.min(devicePixelRatio, 1.5);
    const sizeTrail = () => { trail.width = innerWidth * dpr; trail.height = innerHeight * dpr; };
    sizeTrail(); addEventListener('resize', sizeTrail);
    const pearls = [];
    let lastX = mx, lastY = my;
    addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      const d = Math.hypot(mx - lastX, my - lastY);
      if (d > 26 && pearls.length < 40) {
        pearls.push({ x: mx, y: my, r: 1.5 + Math.random() * 2.5, life: 1, vy: .2 + Math.random() * .5 });
        lastX = mx; lastY = my;
      }
    }, { passive: true });
    const loop = () => {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      tctx.clearRect(0, 0, trail.width, trail.height);
      for (let i = pearls.length - 1; i >= 0; i--) {
        const p = pearls[i];
        p.life -= .022; p.y += p.vy;
        if (p.life <= 0) { pearls.splice(i, 1); continue; }
        const g = tctx.createRadialGradient(p.x * dpr - p.r * .4, p.y * dpr - p.r * .4, 0, p.x * dpr, p.y * dpr, p.r * dpr * 1.2);
        g.addColorStop(0, `rgba(255,255,255,${p.life})`);
        g.addColorStop(.6, `rgba(236,222,196,${p.life * .9})`);
        g.addColorStop(1, `rgba(180,150,110,0)`);
        tctx.fillStyle = g;
        tctx.beginPath(); tctx.arc(p.x * dpr, p.y * dpr, p.r * dpr * 1.2, 0, Math.PI * 2); tctx.fill();
      }
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor], a, button, input, textarea');
      if (!t) return;
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cursor.classList.add('is-hover'); }
      else cursor.classList.add('is-link');
    });
    document.addEventListener('pointerout', (e) => {
      const t = e.target.closest('[data-cursor], a, button, input, textarea');
      if (!t || t.contains(e.relatedTarget)) return;
      cursor.classList.remove('is-hover', 'is-link');
    });
    document.addEventListener('mouseleave', () => { cursor.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { cursor.style.opacity = 1; });
  }

  /* ---------------- MAGNETIC ---------------- */
  A.bindMagnetic = (root = document) => {
    if (!finePointer || reduced) return;
    $$('.magnetic', root).forEach((el) => {
      if (el._mag) return; el._mag = true;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * .35, y = (e.clientY - r.top - r.height / 2) * .45;
        window.gsap ? gsap.to(el, { x, y, duration: .5, ease: 'power3.out' }) : (el.style.transform = `translate(${x}px,${y}px)`);
      });
      el.addEventListener('pointerleave', () => {
        window.gsap ? gsap.to(el, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, .35)' }) : (el.style.transform = '');
      });
    });
  };

  /* ---------------- TILT + GLARE + BURST ---------------- */
  A.bindTilt = (root = document) => {
    if (!finePointer || reduced) return;
    $$('.tilt', root).forEach((el) => {
      if (el._tilt) return; el._tilt = true;
      const base = getComputedStyle(el).transform;
      const baseRot = (() => { const m = base.match(/matrix\(([^)]+)\)/); if (!m) return 0; const v = m[1].split(',').map(parseFloat); return Math.round(Math.atan2(v[1], v[0]) * 180 / Math.PI); })();
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px_ = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--gx', px_ * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%');
        gsap.to(el, { rotateY: (px_ - .5) * 14, rotateX: (.5 - py) * 12, rotateZ: baseRot, transformPerspective: 900, duration: .6, ease: 'power3.out' });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { rotateY: 0, rotateX: 0, rotateZ: baseRot, duration: 1.1, ease: 'elastic.out(1, .5)' }));
      if (el.classList.contains('col-card')) {
        el.addEventListener('pointerenter', (e) => burst(el, e));
      }
    });
  };
  function burst(el, e) {
    const r = el.getBoundingClientRect();
    const x0 = e.clientX - r.left, y0 = e.clientY - r.top;
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('span');
      p.className = 'burst-pearl';
      const s = 4 + Math.random() * 8;
      p.style.cssText = `left:${x0}px;top:${y0}px;width:${s}px;height:${s}px`;
      el.appendChild(p);
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
      gsap.fromTo(p, { x: 0, y: 0, opacity: 1, scale: .3 },
        { x: Math.cos(a) * d, y: Math.sin(a) * d - 30, opacity: 0, scale: 1, duration: 1.2 + Math.random() * .6, ease: 'power3.out', onComplete: () => p.remove() });
    }
  }

  /* ---------------- HEADER ---------------- */
  const header = $('#header');
  let lastY = 0;
  A.onScroll = (y) => {
    header.classList.toggle('is-scrolled', y > 40);
    const menuOpen = $('#menuToggle').getAttribute('aria-expanded') === 'true';
    if (!menuOpen) header.classList.toggle('is-hidden', y > lastY && y > 300);
    lastY = y;
  };
  addEventListener('scroll', () => { if (!A.lenis) A.onScroll(scrollY); }, { passive: true });

  /* ---------------- MENU OVERLAY ---------------- */
  const menu = $('#menuOverlay'), menuBtn = $('#menuToggle');
  const PREVIEW = { claw: [695, 248, 470], scrunchie: [1228, 205, 430], pin: [707, 845, 400], barrette: [895, 378, 360], bow: [1290, 452, 400], comb: [1252, 732, 480] };
  let menuTl;
  const openMenu = () => {
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    header.classList.remove('is-hidden');
    A.lenis && A.lenis.stop();
    if (window.gsap && !reduced) {
      menuTl = gsap.timeline();
      menuTl.fromTo('.menu__bg', { clipPath: 'circle(0% at calc(100% - 60px) 42px)' }, { clipPath: 'circle(150% at calc(100% - 60px) 42px)', duration: 1, ease: 'power3.inOut' })
        .fromTo('.menu__links a', { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: .9, stagger: .05, ease: 'power4.out' }, '-=.45')
        .fromTo('.menu .eyebrow, .menu__contact', { opacity: 0 }, { opacity: 1, duration: .6 }, '-=.6');
    } else { $('.menu__bg').style.clipPath = 'none'; }
    setTimeout(() => $('.menu__links a').focus(), 300);
  };
  const closeMenu = () => {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    A.lenis && A.lenis.start();
    if (window.gsap && !reduced) {
      gsap.to('.menu__links a', { yPercent: -110, duration: .45, stagger: .02, ease: 'power3.in' });
      gsap.to('.menu__bg', { clipPath: 'circle(0% at calc(100% - 60px) 42px)', duration: .8, delay: .25, ease: 'power3.inOut', onComplete: () => (menu.hidden = true) });
    } else menu.hidden = true;
  };
  menuBtn.addEventListener('click', () => (menuBtn.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu()));
  $$('.menu a').forEach((a) => a.addEventListener('click', closeMenu));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!menu.hidden) closeMenu(); closeBag(); closeModal(); } });
  // floating preview following cursor
  const preview = $('#menuPreview');
  if (finePointer) {
    let pvx = 0, pvy = 0;
    menu.addEventListener('pointermove', (e) => {
      if (!window.gsap) return;
      gsap.to(preview, { left: e.clientX + 170, top: e.clientY, rotateY: (e.movementX || 0) * 1.4, rotateZ: (e.movementX || 0) * .4, duration: .7, ease: 'power3.out' });
      pvx = e.clientX; pvy = e.clientY;
    });
    $$('[data-preview]').forEach((a) => {
      a.addEventListener('pointerenter', () => {
        const c = PREVIEW[a.dataset.preview];
        preview.style.setProperty('--cx', c[0]); preview.style.setProperty('--cy', c[1]); preview.style.setProperty('--cw', c[2]);
        gsap.to(preview, { opacity: 1, scale: 1, duration: .5, ease: 'power3.out' });
      });
      a.addEventListener('pointerleave', () => gsap.to(preview, { opacity: 0, scale: .85, duration: .4 }));
    });
  }

  /* ---------------- TOAST ---------------- */
  const toastEl = $('#toast'); let toastT;
  const toast = (msg, action) => {
    toastEl.innerHTML = '';
    const s = document.createElement('span'); s.textContent = msg; toastEl.appendChild(s);
    if (action) {
      const b = document.createElement('button');
      b.className = 'toast__btn'; b.type = 'button'; b.textContent = action.label;
      b.addEventListener('click', () => { toastEl.classList.remove('is-on'); action.onClick(); });
      toastEl.appendChild(b);
    }
    toastEl.classList.add('is-on'); clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), action ? 4200 : 2600);
  };

  /* ---------------- BAG ---------------- */
  const BAG_KEY = 'aurelle-bag';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(BAG_KEY)) || []; } catch (_) { bag = []; }
  bag = Array.isArray(bag) ? bag.filter((i) => i && PRODUCTS.some((p) => p.id === i.id) && i.qty > 0) : [];
  const bagEl = $('#bag'), bagItems = $('#bagItems'), bagCount = $('#bagCount');
  const priceOf = (p) => p.sale || p.price;
  const saveBag = () => { try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (_) {} };
  const bagTotalCount = () => bag.reduce((s, i) => s + i.qty, 0);
  let pendingFlights = 0; // boxes still flying → count updates when they land
  function renderBag() {
    if (!pendingFlights) bagCount.textContent = bagTotalCount();
    if (!bag.length) {
      bagItems.innerHTML = '<li class="bag__empty">Your bag is waiting for something beautiful.</li>';
    } else {
      bagItems.innerHTML = bag.map((i) => {
        const p = PRODUCTS.find((x) => x.id === i.id);
        return `<li class="bag-item">${cropHTML(p.crop, p.name)}
          <div><h3>${p.name}</h3><p>${p.cat}</p>
          <div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Decrease quantity of ${p.name}">−</button><span>${i.qty}</span><button data-q="1" data-id="${p.id}" aria-label="Increase quantity of ${p.name}">+</button></div></div>
          <div class="bag-item__right"><strong>${inr(priceOf(p) * i.qty)}</strong><button data-rm="${p.id}">Remove</button></div></li>`;
      }).join('');
    }
    const total = bag.reduce((s, i) => s + priceOf(PRODUCTS.find((x) => x.id === i.id)) * i.qty, 0);
    $('#bagTotal').textContent = inr(total);
    $('#bagShip').textContent = total === 0 ? 'Free shipping across India above ₹1,499.' : total >= 1499 ? '✦ You have unlocked free shipping.' : `Add ${inr(1499 - total)} more for free shipping.`;
    $('#bagBar').style.width = Math.min(100, (total / 1499) * 100) + '%';
    $('#bagBar').parentElement.classList.toggle('is-full', total >= 1499);
  }

  /* landing: count bump, bag "gulp", toast with View Bag */
  function landInBag(p) {
    bagCount.textContent = Math.max(0, bagTotalCount() - pendingFlights); // boxes still in the air aren't counted yet
    bagCount.classList.remove('bump'); void bagCount.offsetWidth; bagCount.classList.add('bump');
    const bt = $('#bagToggle');
    bt.classList.remove('is-gulp'); void bt.offsetWidth; bt.classList.add('is-gulp');
    if (window.gsap && !reduced) gsap.fromTo('#bagToggle svg', { scale: 1.45, rotate: -14 }, { scale: 1, rotate: 0, duration: 1, ease: 'elastic.out(1, .35)' });
    toast(`${p.name} is packed & in your bag ✦`, { label: 'View Bag', onClick: openBag });
  }

  /* button feedback: "Added ✓" */
  function markAdded(btn) {
    if (!btn) return;
    const span = btn.querySelector('span') || btn;
    if (!btn.dataset.label) btn.dataset.label = span.textContent;
    span.textContent = 'Added ✓';
    btn.classList.add('is-added');
    clearTimeout(btn._addedT);
    btn._addedT = setTimeout(() => { span.textContent = btn.dataset.label; btn.classList.remove('is-added'); }, 1900);
  }

  /* ---------- GIFT-BOX PACK & FLY animation ---------- */
  const BOW_SVG = '<svg viewBox="0 0 64 36" aria-hidden="true"><path d="M32 24C20 4 2 6 6 20c3 10 18 8 26 4z" fill="url(#goldGrad)"/><path d="M32 24C44 4 62 6 58 20c-3 10-18 8-26 4z" fill="url(#goldGrad)"/><path d="M30 25l-9 11M34 25l9 11" stroke="url(#goldGrad)" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="24" r="4.6" fill="#F3DDB0"/></svg>';
  let packLayer;
  function packAndFly(p, sourceEl) {
    if (!packLayer) { packLayer = document.createElement('div'); packLayer.className = 'pack-layer'; packLayer.setAttribute('aria-hidden', 'true'); document.body.appendChild(packLayer); }
    const BW = 132, BH = 112;
    const r = (sourceEl && sourceEl.getBoundingClientRect()) || { left: innerWidth / 2 - 60, top: innerHeight / 2 - 60, width: 120, height: 120 };
    const srcVisible = r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    const src = srcVisible ? r : { left: innerWidth / 2 - 80, top: innerHeight / 2 - 100, width: 160, height: 200 };
    // box sits on the centre of the product, kept inside the viewport
    const bx = Math.min(Math.max(src.left + src.width / 2 - BW / 2, 16), innerWidth - BW - 16);
    const by = Math.min(Math.max(src.top + src.height / 2 - BH / 2 + 30, 90), innerHeight - BH - 30);

    const pack = document.createElement('div');
    pack.className = 'pack';
    pack.style.cssText = `left:${bx}px;top:${by}px;width:${BW}px;height:${BH}px`;
    pack.innerHTML = `<div class="pack__glow"></div><div class="pack__shadow"></div><div class="pack__back"></div>
      <div class="pack__item crop" style="--cx:${p.crop[0]};--cy:${p.crop[1]};--cw:${p.crop[2] * .8};left:${src.left - bx}px;top:${src.top - by}px;width:${src.width}px;height:${src.height}px"><img src="${IMG}" alt="" /></div>
      <div class="pack__front"><span class="pack__brand">AURELLE</span></div>
      <div class="pack__lid"></div><div class="pack__bow">${BOW_SVG}</div>`;
    packLayer.appendChild(pack);
    header.classList.remove('is-hidden');

    const item = $('.pack__item', pack);
    const ITEM = 92; // final width inside the box
    const scale = ITEM / src.width;
    const dx = BW / 2 - (src.left - bx + src.width / 2);
    const dy = 34 - (src.top - by + src.height / 2);

    gsap.set($('.pack__lid', pack), { y: -95, rotation: -24, opacity: 0 });
    gsap.set($('.pack__bow', pack), { scale: 0, rotation: -20 });

    const tl = gsap.timeline({ onComplete: () => { pack.remove(); pendingFlights--; landInBag(p); } });
    tl
      // 1. box rises in, product lifts off the card
      .from([$('.pack__back', pack), $('.pack__front', pack), $('.pack__shadow', pack)], { y: 40, opacity: 0, duration: .45, stagger: .04, ease: 'back.out(1.6)' }, 0)
      .to($('.pack__glow', pack), { opacity: 1, duration: .5 }, 0)
      .to(item, { scale: scale * 1.15, x: dx, y: dy - 60, rotation: -8, duration: .6, ease: 'power3.inOut' }, 0)
      // 2. drops into the box (front face hides it)
      .to(item, { scale, y: dy + 40, rotation: 0, duration: .32, ease: 'power2.in' }, .62)
      .to($('.pack__front', pack), { scaleY: .94, transformOrigin: '50% 100%', duration: .1, yoyo: true, repeat: 1 }, .9)
      // 3. lid closes
      .to($('.pack__lid', pack), { y: 0, rotation: 0, opacity: 1, duration: .38, ease: 'back.out(2.2)' }, .98)
      .set(item, { opacity: 0 }, 1.2)
      // 4. bow pops + pearl sparkle
      .to($('.pack__bow', pack), { scale: 1, rotation: 0, duration: .7, ease: 'elastic.out(1, .4)' }, 1.24)
      .add(() => sparkle(pack, BW / 2, 22), 1.26)
      // 5. hop, then fly along an arc into the bag
      .to(pack, { y: -18, scale: 1.06, duration: .2, ease: 'power2.out' }, 1.55)
      .add(() => {
        const t = $('#bagToggle').getBoundingClientRect();
        const fx = t.left + t.width / 2 - (bx + BW / 2), fy = t.top + t.height / 2 - (by + BH / 2);
        const flight = { duration: .95, ease: 'power2.in', scale: .14, rotation: fx > 0 ? 22 : -22, opacity: .9 };
        if (window.MotionPathPlugin) {
          flight.motionPath = { path: [{ x: 0, y: -18 }, { x: fx * .35, y: Math.min(fy, 0) - 150 }, { x: fx, y: fy }], curviness: 1.3 };
        } else { flight.x = fx; flight.y = fy; }
        tl.pause();
        gsap.to(pack, { ...flight, onComplete: () => tl.resume() });
        gsap.to($('.pack__glow', pack), { opacity: 0, duration: .4 });
        gsap.to($('.pack__shadow', pack), { opacity: 0, duration: .2 });
      }, 1.76)
      .to({}, { duration: .01 });
  }
  function sparkle(host, x, y) {
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('span');
      s.className = 'burst-pearl';
      const size = 4 + Math.random() * 7;
      s.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
      host.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
      gsap.fromTo(s, { x: 0, y: 0, opacity: 1, scale: .4 }, { x: Math.cos(a) * d, y: Math.sin(a) * d - 20, opacity: 0, scale: 1, duration: .9 + Math.random() * .5, ease: 'power3.out', onComplete: () => s.remove() });
    }
  }

  function addToBag(id, sourceEl, btn) {
    const p = PRODUCTS.find((x) => x.id === id);
    const f = bag.find((i) => i.id === id);
    f ? f.qty++ : bag.push({ id, qty: 1 });
    saveBag();
    markAdded(btn);
    if (window.gsap && !reduced) {
      pendingFlights++;
      renderBag();
      packAndFly(p, sourceEl);
    } else {
      renderBag();
      landInBag(p);
    }
  }
  A.addToBag = addToBag;
  bagItems.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const it = bag.find((i) => i.id === q.dataset.id); it.qty += +q.dataset.q; if (it.qty < 1) bag = bag.filter((i) => i !== it); }
    if (rm) bag = bag.filter((i) => i.id !== rm.dataset.rm);
    saveBag(); renderBag();
  });
  let lastFocus;
  const openBag = () => { lastFocus = document.activeElement; bagEl.classList.add('is-open'); bagEl.setAttribute('aria-hidden', 'false'); A.lenis && A.lenis.stop(); setTimeout(() => $('.bag__head .icon-btn').focus(), 100); };
  function closeBag() { if (!bagEl.classList.contains('is-open')) return; bagEl.classList.remove('is-open'); bagEl.setAttribute('aria-hidden', 'true'); A.lenis && A.lenis.start(); lastFocus && lastFocus.focus(); }
  $('#bagToggle').addEventListener('click', openBag);
  $$('[data-close-bag]').forEach((b) => b.addEventListener('click', closeBag));
  $('#checkoutBtn').addEventListener('click', () => toast(bag.length ? 'This is a demo store — checkout coming soon ✦' : 'Your bag is empty'));
  renderBag();

  /* ---------------- PRODUCT GRID ---------------- */
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  const WISH_KEY = 'aurelle-wish';
  let wish = []; try { wish = JSON.parse(localStorage.getItem(WISH_KEY)) || []; } catch (_) {}
  $('#productGrid').innerHTML = PRODUCTS.map((p) => {
    const altMedia = p.alt.photo
      ? `<div class="crop alt"><img class="cover" src="${px(p.alt.photo, 800)}" alt="${p.alt.alt}" loading="lazy" decoding="async" /></div>`
      : cropHTML(p.alt.crop, '', 'alt');
    return `<article class="product reveal" data-cursor="View">
      <div class="product__media">
        ${p.tag ? `<span class="product__tag ${p.tag === 'New' ? 'product__tag--new' : ''}">${p.tag}</span>` : ''}
        <button class="product__wish ${wish.includes(p.id) ? 'is-on' : ''}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist" aria-pressed="${wish.includes(p.id)}">${heart}</button>
        ${cropHTML(p.crop, p.name + ' – ' + p.cat, 'main')}
        ${altMedia}
        <div class="product__actions"><button class="qv" data-qv="${p.id}">Quick View</button><button class="add" data-add="${p.id}">Add to Bag</button></div>
      </div>
      <div class="product__info"><div><h3>${p.name}</h3><p>${p.cat}</p></div>
        <p class="product__price">${p.sale ? `${inr(p.sale)}<del>${inr(p.price)}</del>` : inr(p.price)}</p></div>
    </article>`;
  }).join('');
  $('#productGrid').addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]'), qv = e.target.closest('[data-qv]'), w = e.target.closest('[data-wish]');
    if (add) addToBag(add.dataset.add, add.closest('.product').querySelector('.crop.main'), add);
    if (qv) openModal(qv.dataset.qv);
    if (w) {
      const on = !wish.includes(w.dataset.wish);
      wish = on ? [...wish, w.dataset.wish] : wish.filter((x) => x !== w.dataset.wish);
      w.classList.toggle('is-on', on); w.setAttribute('aria-pressed', on);
      try { localStorage.setItem(WISH_KEY, JSON.stringify(wish)); } catch (_) {}
      if (on && window.gsap) gsap.fromTo(w, { scale: .6 }, { scale: 1, duration: .8, ease: 'elastic.out(1, .4)' });
      toast(on ? 'Saved to your wishlist ♡' : 'Removed from wishlist');
    }
  });

  /* ---------------- QUICK VIEW ---------------- */
  const modal = $('#quickView');
  let modalProduct;
  function openModal(id) {
    const p = PRODUCTS.find((x) => x.id === id); modalProduct = p;
    const m = $('#qvMedia');
    m.style.setProperty('--cx', p.crop[0]); m.style.setProperty('--cy', p.crop[1]); m.style.setProperty('--cw', p.crop[2] * .85);
    $('img', m).alt = p.name;
    $('#qvCat').textContent = p.cat;
    $('#qvName').textContent = p.name;
    $('#qvPrice').innerHTML = p.sale ? `${inr(p.sale)}<del>${inr(p.price)}</del>` : inr(p.price);
    $('#qvDesc').textContent = p.desc;
    $('#qvSpecs').innerHTML = p.specs.map((s) => `<li>${s}</li>`).join('');
    lastFocus = document.activeElement;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    A.lenis && A.lenis.stop();
    setTimeout(() => $('.modal__close').focus(), 100);
  }
  A.openModal = openModal;
  function closeModal() { if (!modal.classList.contains('is-open')) return; modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); A.lenis && A.lenis.start(); lastFocus && lastFocus.focus(); }
  $$('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModal));
  $('#qvAdd').addEventListener('click', (e) => {
    addToBag(modalProduct.id, $('#qvMedia'), e.currentTarget);
    setTimeout(closeModal, 650); // let the product lift out of the modal first
  });

  /* ---------------- 3D SHOWCASE RING ---------------- */
  (function showcase() {
    const ring = $('#showRing'), stage = $('#showStage');
    const N = PRODUCTS.length, step = 360 / N;
    ring.innerHTML = PRODUCTS.map((p, i) => `<div class="ring-item" data-i="${i}"><div class="ring-item__card">${cropHTML(p.crop, p.name)}</div></div>`).join('');
    const items = $$('.ring-item', ring);
    const state = { rot: 0 };
    let active = -1;
    const radius = () => Math.max(260, Math.min(innerWidth * .36, 520));
    function render() {
      const R = radius();
      ring.style.transform = `translateZ(${-R}px) rotateY(${-state.rot}deg)`;
      items.forEach((el, i) => {
        const a = i * step;
        el.style.transform = `translate(-50%, -50%) rotateY(${a}deg) translateZ(${R}px) rotateY(${-(a - state.rot) * .55}deg)`;
        let d = Math.abs(((a - state.rot) % 360 + 540) % 360 - 180); // 0 = front
        const k = d / 180;
        el.style.filter = `brightness(${1 - k * .6}) blur(${k * 3}px)`;
        el.style.zIndex = Math.round(100 - d);
      });
      const idx = ((Math.round(state.rot / step) % N) + N) % N;
      if (idx !== active) setActive(idx);
    }
    function setActive(i) {
      active = i;
      const p = PRODUCTS[i];
      items.forEach((el, j) => el.classList.toggle('is-active', j === i));
      $('#showIdx').textContent = String(i + 1).padStart(2, '0');
      const fields = ['#showName', '#showDesc', '#showPrice'];
      const apply = () => { $('#showName').textContent = p.name; $('#showDesc').textContent = p.desc; $('#showPrice').innerHTML = p.sale ? `${inr(p.sale)} <del style="opacity:.5;font-size:.8em">${inr(p.price)}</del>` : inr(p.price); };
      if (window.gsap && !reduced) gsap.fromTo(fields, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .06, ease: 'power3.out', onStart: apply });
      else apply();
      $('#showLight').style.setProperty('--show-glow', p.glow);
    }
    const goTo = (target) => {
      if (window.gsap) gsap.to(state, { rot: target, duration: reduced ? 0 : 1.1, ease: 'power3.out', onUpdate: render });
      else { state.rot = target; render(); }
    };
    const snap = (dir = 0) => goTo((Math.round(state.rot / step) + dir) * step);
    $('#showNext').addEventListener('click', () => snap(1));
    $('#showPrev').addEventListener('click', () => snap(-1));
    stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); snap(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); snap(-1); } if (e.key === 'Enter') openModal(PRODUCTS[active].id); });
    $('#showView').addEventListener('click', () => openModal(PRODUCTS[active].id));
    $('#showAdd').addEventListener('click', (e) => addToBag(PRODUCTS[active].id, $('.ring-item.is-active .crop', ring), e.currentTarget));
    // drag / swipe
    let dragging = false, sx = 0, sr = 0, moved = 0;
    stage.addEventListener('pointerdown', (e) => { dragging = true; sx = e.clientX; sr = state.rot; moved = 0; window.gsap && gsap.killTweensOf(state); stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - sx; moved = Math.abs(dx); state.rot = sr - dx * .22; render(); });
    const end = (e) => {
      if (!dragging) return; dragging = false;
      if (moved < 6) { // click on an item → bring it to front
        const it = e.target.closest('.ring-item');
        if (it) { const i = +it.dataset.i; let target = i * step; const cur = state.rot; target += Math.round((cur - target) / 360) * 360; goTo(target); return; }
      }
      snap(0);
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    addEventListener('resize', render);
    render();
    // gentle idle rotation while in view
    let idle;
    const startIdle = () => { if (reduced) return; clearInterval(idle); idle = setInterval(() => { if (!dragging && !document.hidden) snap(1); }, 4200); };
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? startIdle() : clearInterval(idle)), { threshold: .3 });
    io.observe(stage);
    stage.addEventListener('pointerenter', () => clearInterval(idle));
    stage.addEventListener('pointerleave', startIdle);
  })();

  /* ---------------- STYLING STUDIO ---------------- */
  (function studio() {
    const DATA = [
      { product: 'tortoise-claw', photo: 22469099, alt: 'Clear claw clip in long hair in golden sunlight', kicker: 'Pair with · Tortoiseshell Claw Clip', head: 'Twist, clip, go.', text: 'A loose twist secured with a claw clip — effortless, soft and sunlit. The everyday signature.' },
      { product: 'pearl-slide', photo: 6926838, alt: 'Woman tying a silk ribbon around a high bun in the mirror', kicker: 'Pair with · Pearl Slide Hair Pin', head: 'The elegant bun.', text: 'A high, polished bun wrapped in silk, finished with two pearl slides at the nape.' },
      { product: 'gold-bow', photo: 35001379, alt: 'Woman wearing an ivory satin bow in her hair', kicker: 'Pair with · Golden Bow Barrette', head: 'Bow for the evening.', text: 'Half-up waves tied with a statement bow — romantic, a little playful, entirely party-ready.' },
      { product: 'crystal-comb', photo: 9941096, alt: 'Bridal curled updo finished with a pearl and crystal hair vine', kicker: 'Pair with · Crystal Garden Hair Comb', head: 'Something to remember.', text: 'Soft curls gathered into an updo, crowned with crystal leaves and pearl buds.' },
      { product: 'blush-scrunchie', photo: 8467968, alt: 'Long braid tied with a thin black ribbon on white linen', kicker: 'Pair with · Blush Satin Scrunchie', head: 'Sleek & composed.', text: 'A neat braid finished with a slim ribbon — tidy enough for the boardroom, soft enough for after.' },
    ];
    // warm the cache
    DATA.forEach((d) => { const i = new Image(); i.src = px(d.photo, 1400); });
    const img = $('#studioImg'), tabs = $$('.studio__tab'), addBtn = $('#studioAdd');
    let current = 0;
    const setButton = (d) => {
      const p = PRODUCTS.find((x) => x.id === d.product);
      $('span', addBtn).textContent = `Shop the look · ${inr(p.sale || p.price)}`;
      addBtn.dataset.label = $('span', addBtn).textContent;
      addBtn.setAttribute('aria-label', `Add ${p.name} to bag`);
    };
    // the product "rises" from just above the button
    const fromAbove = { getBoundingClientRect: () => { const r = addBtn.getBoundingClientRect(); return { left: r.left + r.width / 2 - 70, top: r.top - 150, width: 140, height: 140, bottom: r.top - 10 }; } };
    addBtn.addEventListener('click', () => addToBag(DATA[current].product, fromAbove, addBtn));
    setButton(DATA[0]);
    const set = (i) => {
      const d = DATA[i];
      current = i;
      setButton(d);
      tabs.forEach((t, j) => { t.classList.toggle('is-active', j === i); t.setAttribute('aria-selected', j === i); });
      const swap = () => { img.src = px(d.photo, 1400); img.alt = d.alt; $('#studioKicker').textContent = d.kicker; $('#studioHead').textContent = d.head; $('#studioText').textContent = d.text; };
      if (window.gsap && !reduced) {
        gsap.timeline()
          .to('#studioFrame', { clipPath: 'inset(0 0 100% 0 round 28px)', duration: .55, ease: 'power3.in' })
          .add(swap)
          .set(img, { scale: 1.25 })
          .to('#studioFrame', { clipPath: 'inset(0 0 0% 0 round 28px)', duration: .9, ease: 'power4.out' })
          .to(img, { scale: 1, duration: 1.6, ease: 'power3.out' }, '<')
          .fromTo('.studio__caption > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .7, ease: 'power3.out' }, '<.2');
      } else swap();
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => set(i)));
    $('.studio__tabs').addEventListener('keydown', (e) => {
      const cur = tabs.findIndex((t) => t.classList.contains('is-active'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (cur + 1) % tabs.length; tabs[n].focus(); set(n); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (cur - 1 + tabs.length) % tabs.length; tabs[n].focus(); set(n); }
    });
  })();

  /* ---------------- REVIEWS ---------------- */
  (function reviews() {
    const track = $('#revTrack'), cards = $$('.review', track);
    let i = 0, timer;
    const go = (n) => {
      i = (n + cards.length) % cards.length;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      track.style.transform = `translateX(${-i * (cards[0].offsetWidth + gap)}px)`;
      cards.forEach((c, j) => c.classList.toggle('is-dim', j !== i));
    };
    $('#revNext').addEventListener('click', () => { go(i + 1); restart(); });
    $('#revPrev').addEventListener('click', () => { go(i - 1); restart(); });
    const restart = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => go(i + 1), 6000); };
    // swipe
    let sx = null;
    track.addEventListener('pointerdown', (e) => (sx = e.clientX));
    track.addEventListener('pointerup', (e) => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); } sx = null; });
    addEventListener('resize', () => go(i));
    go(0); restart();
  })();

  /* ---------------- NEWSLETTER ---------------- */
  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#newsEmail'), msg = $('#newsMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      msg.textContent = 'Please enter a valid email address.';
      window.gsap && gsap.fromTo('.newsletter__form', { x: -8 }, { x: 0, duration: .6, ease: 'elastic.out(1, .3)' });
      return;
    }
    msg.textContent = 'Welcome to AURELLE ✦ Your first styling letter is on its way.';
    input.value = '';
    window.gsap && gsap.fromTo(msg, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out' });
  });

  /* ---------------- CONTACT FORM ---------------- */
  (function contact() {
    const form = $('#contactForm');
    const rules = {
      name: (v) => v.trim().length >= 2 || 'Please tell us your name.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email.',
      phone: (v) => !v.trim() || /^[0-9+\s-]{8,16}$/.test(v.trim()) || 'Please enter a valid phone number.',
      subject: (v) => v.trim().length >= 2 || 'Please add a subject.',
      message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
    };
    const check = (el) => {
      const res = rules[el.name](el.value);
      const f = el.closest('.field');
      f.classList.toggle('is-error', res !== true);
      $('.field__err', f).textContent = res === true ? '' : res;
      el.setAttribute('aria-invalid', res !== true);
      return res === true;
    };
    $$('input, textarea', form).forEach((el) => {
      el.addEventListener('blur', () => el.value && check(el));
      el.addEventListener('input', () => el.closest('.field').classList.contains('is-error') && check(el));
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = $$('input, textarea', form).map(check).every(Boolean);
      const msg = $('#contactMsg');
      if (!ok) { msg.textContent = ''; $('.is-error input, .is-error textarea', form)?.focus(); return; }
      msg.textContent = 'Thank you — we will be in touch within one working day. ✦';
      form.reset();
    });
  })();

  /* ---------------- FOOTER PEARLS ---------------- */
  (function footerPearls() {
    const wrap = $('#footerWord'), c = $('#footerPearls');
    if (!wrap || reduced) return;
    const ctx = c.getContext('2d'), dpr = Math.min(devicePixelRatio, 1.5);
    let parts = [], running = false;
    const size = () => { c.width = wrap.offsetWidth * dpr; c.height = wrap.offsetHeight * dpr; };
    size(); addEventListener('resize', size);
    const spawn = (x, y) => { for (let i = 0; i < 2; i++) parts.push({ x: x * dpr + (Math.random() - .5) * 30, y: y * dpr, r: (2 + Math.random() * 5) * dpr, vy: -(.4 + Math.random() * 1.2) * dpr, vx: (Math.random() - .5) * .6, life: 1 }); };
    const loop = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      parts = parts.filter((p) => (p.life -= .012) > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        const g = ctx.createRadialGradient(p.x - p.r * .35, p.y - p.r * .35, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255,255,255,${p.life})`); g.addColorStop(.55, `rgba(240,228,206,${p.life})`); g.addColorStop(1, `rgba(170,140,100,${p.life * .6})`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (parts.length) requestAnimationFrame(loop); else running = false;
    };
    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top);
      if (!running) { running = true; loop(); }
    });
  })();

  /* ---------------- BACK TO TOP ---------------- */
  $('#toTop').addEventListener('click', () => (A.lenis ? A.lenis.scrollTo(0, { duration: 2 }) : scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })));

  /* anchor links through Lenis */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    const go = () => (A.lenis ? A.lenis.scrollTo(t, { offset: 0, duration: 1.6 }) : t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
    menu.hidden ? go() : setTimeout(go, 700);
  });
})();
