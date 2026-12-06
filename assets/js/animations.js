/* =========================================================
   AURELLE – animations.js
   Preloader, Lenis smooth scroll, GSAP ScrollTrigger choreography.
   ========================================================= */
(() => {
  'use strict';
  const A = window.AURELLE || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = A.reduced;
  const hasGSAP = typeof window.gsap !== 'undefined';

  /* ---------- graceful no-GSAP fallback ---------- */
  if (!hasGSAP) {
    document.body.classList.remove('is-loading');
    $('#preloader')?.remove();
    $$('.reveal, .hero__desc, .hero__ctas, .hero__eyebrow').forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('.hero__title [data-split]').forEach((el) => (el.style.opacity = 1));
    A.ready = true;
    window.dispatchEvent(new Event('aurelle:ready'));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);
  gsap.config({ nullTargetWarn: false });

  /* ---------- split helpers ---------- */
  function splitChars(el) {
    const text = el.textContent;
    el.textContent = '';
    for (const ch of text) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch === ' ' ? ' ' : ch;
      el.appendChild(s);
    }
    return $$('.ch', el);
  }
  function splitWords(el) {
    // preserves <em> wrappers
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return $$('.w > span', el);
  }

  const heroChars = $$('.hero__title [data-split]').flatMap(splitChars);
  $$('.reveal-words').forEach(splitWords);
  if (!reduced) gsap.set(heroChars, { yPercent: 70, rotateX: -70, filter: 'blur(8px)', opacity: 0 });
  else gsap.set(heroChars, { opacity: 1 });

  /* ---------- Lenis ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: .95, touchMultiplier: 1.4 });
    A.lenis = lenis;
    lenis.stop();
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      A.scrollVelocity = e.velocity || 0;
      A.onScroll && A.onScroll(e.scroll);
    });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    addEventListener('scroll', () => { A.onScroll && A.onScroll(scrollY); }, { passive: true });
  }

  /* ---------- progress ---------- */
  const sections = $$('main > section');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      gsap.set('#progressLine', { scaleX: self.progress });
      gsap.set('#progressRail', { scaleY: self.progress });
    },
  });
  sections.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top center', end: 'bottom center', onToggle: (st) => st.isActive && ($('#progressNum').textContent = String(i + 1).padStart(2, '0')) }));

  /* ---------- PRELOADER (≤ 2s) ---------- */
  const counter = { v: 0 };
  const pre = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (reduced) {
    pre.set('#preloader', { autoAlpha: 0 }).add(done);
  } else {
    pre
      .to('.preloader__mono', { opacity: 1, scale: 1, duration: .8 }, 0)
      .to('.preloader__word span', { opacity: 1, filter: 'blur(0px)', y: 0, stagger: .06, duration: .7 }, .15)
      .to(counter, { v: 100, duration: 1.35, ease: 'power2.inOut', onUpdate: () => ($('#loadCount').textContent = Math.round(counter.v)) }, 0)
      .to('.preloader__center', { opacity: 0, y: -20, duration: .4, ease: 'power2.in' }, 1.4)
      .to('.preloader__dust', { opacity: 0, duration: .4 }, 1.4)
      .to('.preloader__curtain--top', { yPercent: -100, duration: .9, ease: 'power4.inOut' }, 1.55)
      .to('.preloader__curtain--bottom', { yPercent: 100, duration: .9, ease: 'power4.inOut' }, 1.55)
      .add(done, 1.7);
  }
  function done() {
    A.ready = true;
    document.body.classList.remove('is-loading');
    A.stopPreloaderDust && A.stopPreloaderDust();
    lenis && lenis.start();
    window.dispatchEvent(new Event('aurelle:ready'));
    heroIntro();
    gsap.delayedCall(.6, () => $('#preloader')?.remove());
  }

  /* ---------- HERO INTRO ---------- */
  function heroIntro() {
    if (reduced) {
      gsap.set([heroChars, '.hero__desc', '.hero__ctas', '.hero__eyebrow'], { opacity: 1 });
      return;
    }
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .to('.hero__eyebrow', { opacity: 1, duration: 1 }, 0)
      .fromTo('.hero__eyebrow .line', { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.2 }, 0)
      .to(heroChars, { opacity: 1, yPercent: 0, y: 0, rotateX: 0, filter: 'blur(0px)', duration: 1.3, stagger: .035 }, .1)
      .fromTo('.hero__desc', { y: 30 }, { opacity: 1, y: 0, duration: 1.2 }, .7)
      .fromTo('.hero__ctas', { y: 30 }, { opacity: 1, y: 0, duration: 1.2 }, .85)
      .from('.hero__meta p', { opacity: 0, x: 30, stagger: .08, duration: 1 }, 1)
      .from('.header', { yPercent: -100, duration: 1.2, clearProps: 'transform' }, .2)
      .from('.scroll-cue', { opacity: 0, y: 20, duration: 1 }, 1.2);
  }

  // hero scroll-out: headline scales down, content lifts
  if (!reduced) {
    gsap.to('.hero__title', { scale: .82, yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    // explicit start values: these elements begin at opacity 0 (intro fades them in), so a plain .to() would record 0 → 0
    gsap.fromTo('.hero__desc, .hero__ctas, .hero__eyebrow', { yPercent: 0, opacity: 1 }, { yPercent: -60, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: '10% top', end: '60% top', scrub: true } });
    gsap.to('.hero__fallback img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: (s) => (A.heroProgress = s.progress) });

  /* ---------- MARQUEE (velocity-reactive) ---------- */
  $$('.marquee__row').forEach((row) => {
    const track = $('.marquee__track', row);
    const dir = +row.dataset.dir;
    let x = 0, speed = reduced ? 0 : .6;
    const half = () => track.scrollWidth / 2;
    gsap.ticker.add(() => {
      const v = Math.min(Math.abs(A.scrollVelocity || 0), 60);
      const s = (speed + v * .25) * (A.scrollVelocity < 0 ? -1 : 1);
      x += s * dir;
      const h = half();
      if (x <= -h) x += h; if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
  if (!reduced) {
    gsap.fromTo('.marquee__row--a', { rotateX: 18 }, { rotateX: -6, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------- word reveals ---------- */
  $$('.reveal-words').forEach((el) => {
    const words = $$('.w > span', el);
    if (reduced) { gsap.set(words, { yPercent: 0 }); return; }
    gsap.to(words, { yPercent: 0, y: 0, duration: 1.2, ease: 'power4.out', stagger: .045, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  // philosophy heading colour scrub
  const philoWords = $$('#philoTitle .w > span');
  if (philoWords.length) {
    gsap.to(philoWords, { color: (i, el) => (el.closest('em') ? '#B98272' : '#241711'), stagger: .08, ease: 'none',
      scrollTrigger: { trigger: '#philoTitle', start: 'top 75%', end: 'bottom 35%', scrub: true } });
  }

  /* ---------- generic reveals (batched) ---------- */
  const setupReveals = () => {
    if (reduced) { gsap.set('.reveal', { opacity: 1, y: 0 }); return; }
    ScrollTrigger.batch('.reveal:not(.is-bound)', {
      start: 'top 90%',
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, overwrite: true }),
    });
    $$('.reveal').forEach((el) => el.classList.add('is-bound'));
  };
  setupReveals();

  /* ---------- philosophy stack ---------- */
  if (!reduced) {
    gsap.from('.stack-card', { y: 120, opacity: 0, rotate: (i) => [-14, 12, -8][i], duration: 1.6, ease: 'power4.out', stagger: .15, scrollTrigger: { trigger: '.philosophy__stack', start: 'top 80%' } });
    gsap.to('.stack-card--1', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.philosophy', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.stack-card--2', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.philosophy', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.stack-card--3', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.philosophy', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.quote p', { scale: .9, ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top bottom', end: 'center center', scrub: true } });
  }

  /* ---------- horizontal collections (desktop) ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const track = $('#colTrack');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      // refreshPriority: refresh the pin first so every trigger below it includes the pin spacing
      scrollTrigger: { trigger: '.collections', pin: '.collections__pin', start: 'top top', end: () => '+=' + dist(), scrub: 1, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1 },
    });
    $$('.col-card').forEach((card) => {
      gsap.fromTo($('.col-card__img img', card), { '--ss': 1.25 }, { '--ss': 1, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true } });
      gsap.fromTo($('.col-card__num', card), { xPercent: 40 }, { xPercent: -20, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => gsap.set(track, { clearProps: 'x' });
  });
  if (!reduced) gsap.from('.col-card', { y: 80, opacity: 0, stagger: .08, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.collections', start: 'top 70%' } });

  /* ---------- showcase entrance ---------- */
  if (!reduced) {
    gsap.from('.showcase__ring', { rotateX: 30, y: 80, opacity: 0, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.showcase', start: 'top 70%' } });
  }

  /* ---------- details: scroll zoom ---------- */
  if (!reduced) {
    gsap.fromTo('.details__zoom img', { '--s': 1.6 }, { '--s': 1, ease: 'none', scrollTrigger: { trigger: '.details__hero', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.details__title span', { yPercent: 80, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.details__hero', start: 'top 55%' } });
    gsap.from('.details__title em', { yPercent: 80, opacity: 0, duration: 1.4, delay: .15, ease: 'power4.out', scrollTrigger: { trigger: '.details__hero', start: 'top 55%' } });
  }

  /* ---------- story parallax + counters ---------- */
  if (!reduced) {
    gsap.fromTo('.parallax', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.story__media', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.story__img', { clipPath: 'inset(100% 0 0 0 round 300px 300px 28px 28px)', duration: 1.6, ease: 'power4.inOut', scrollTrigger: { trigger: '.story__media', start: 'top 75%' } });
  }
  $$('[data-count]').forEach((el) => {
    const o = { v: 0 }, target = +el.dataset.count;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: target, duration: reduced ? 0 : 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) });
  });

  /* ---------- section background parallax glow ---------- */
  if (!reduced) {
    gsap.to('.newsletter__pearls', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.newsletter', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.footer__word span', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'power4.out', scrollTrigger: { trigger: '.footer__word', start: 'top 95%' } });
    // animate the viewport (no CSS transitions on it) instead of the cards themselves
    gsap.fromTo('.reviews__viewport', { x: 140, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.reviews', start: 'top 85%', once: true } });
    gsap.from('.contact__form', { y: 80, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.contact', start: 'top 70%' } });
  }

  /* ---------- bind interactive helpers ---------- */
  A.bindMagnetic && A.bindMagnetic();
  A.bindTilt && A.bindTilt();

  /* order triggers (pin first) and refresh after images/fonts load */
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
