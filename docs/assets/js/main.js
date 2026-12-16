/* The 1 Difference: small, dependency free interactions.
   Every effect checks prefers-reduced-motion and degrades to a still page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: transparent over the hero, solid after, hides on scroll down ---------- */
  const header = $('[data-header]');
  const hero = $('[data-carousel]');
  if (header) {
    let lastY = scrollY, ticking = false;
    const update = () => {
      const y = scrollY;
            const top = !!hero && y < 24;
      header.classList.toggle('over-hero', top);
      header.classList.toggle('is-solid', !top);
      header.classList.toggle('is-hidden', y > lastY && y > 400 && !document.body.classList.contains('nav-open'));
      lastY = y; ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('[data-menu]');
  if (menuBtn) {
    const close = () => { document.body.classList.remove('nav-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); };
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('.nav a').forEach(a => a.addEventListener('click', close));
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- Scroll reveals ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  $$('[data-reveal]').forEach(el => io.observe(el));

  /* ---------- Hero carousel ----------
     The progress bar is the clock: when the active bar finishes filling, the next slide shows.
     Pausing pauses the bar, so the photo and the bar never drift apart. */
  if (hero) {
    const slides = $$('.slide', hero);
    const bars = $$('.bars button', hero);
    const countEl = $('[data-count]', hero);
    const pauseBtn = $('[data-pause]', hero);
    let i = 0, userPaused = reduce, sysPaused = false;
    hero.style.setProperty('--slide-ms', '6000ms');

    const load = idx => {
      const img = $('img', slides[idx]);
      if (img && img.dataset.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; delete img.dataset.src; }
    };
    const applyPause = () => hero.classList.toggle('paused', userPaused || sysPaused);
    const go = n => {
      const next = (n + slides.length) % slides.length;
      if (next === i) return;
      load(next); load((next + 1) % slides.length);
      const prev = slides[i];
      prev.classList.remove('is-active'); prev.classList.add('is-leaving');
      setTimeout(() => prev.classList.remove('is-leaving'), 1300);
      slides[next].classList.add('is-active');
      bars.forEach((b, k) => {
        b.classList.remove('is-active');
        b.classList.toggle('is-done', k < next);
        b.setAttribute('aria-current', k === next ? 'true' : 'false');
      });
      void bars[next].offsetWidth; // restart the fill
      bars[next].classList.add('is-active');
      i = next;
      countEl.textContent = String(i + 1).padStart(2, '0');
    };
    bars.forEach((b, k) => {
      b.addEventListener('click', () => go(k));
      $('i', b).addEventListener('animationend', () => { if (!reduce && k === i) go(i + 1); });
    });
    $('[data-next]', hero)?.addEventListener('click', () => go(i + 1));
    $('[data-prev]', hero)?.addEventListener('click', () => go(i - 1));
    const setUserPaused = p => {
      userPaused = p; applyPause();
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', p);
      pauseBtn.setAttribute('aria-label', p ? 'Play photos' : 'Pause photos');
      $('use', pauseBtn).setAttribute('href', p ? '#i-play' : '#i-pause');
    };
    pauseBtn?.addEventListener('click', () => setUserPaused(!userPaused));
    hero.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    let sx = null;
    hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => {
      if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 48) go(i + (dx < 0 ? 1 : -1));
    });
    // save effort when the hero is off screen or the tab is hidden
    new IntersectionObserver(([e]) => { sysPaused = !e.isIntersecting; applyPause(); }).observe(hero);
    document.addEventListener('visibilitychange', () => { sysPaused = document.hidden; applyPause(); });
    bars[0].setAttribute('aria-current', 'true');
    load(1);
    setUserPaused(reduce);
  }

  /* ---------- Life: moments light up as the connector draws ---------- */
  const moments = $('[data-moments]');
  if (moments) {
    const path = $('.connector path', moments);
    const len = path.getTotalLength();
    path.style.setProperty('--len', len);
    const items = $$('li', moments);
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      moments.querySelector('.connector').classList.add('is-in');
      items.forEach((li, k) => setTimeout(() => li.classList.add('is-lit'), reduce ? 0 : 500 + k * 520));
      obs.disconnect();
    }, { threshold: 0.4 }).observe(moments);
  }

  /* ---------- How it works: phone logging demo ---------- */
  const phone = $('[data-phone]');
  if (phone && !reduce) {
    const opts = $$('[data-opt]', phone);
    const est = $('[data-estimate]', phone);
    const pick = $('[data-pick]', phone);
    const steps = [
      () => { opts.forEach(o => o.classList.remove('is-on')); est.classList.remove('is-up'); pick.classList.remove('is-added'); },
      () => opts[0].classList.add('is-on'),
      () => est.classList.add('is-up'),
      () => { est.classList.remove('is-up'); opts[0].classList.remove('is-on'); opts[2].classList.add('is-on'); },
      () => pick.classList.add('is-added'),
    ];
    let s = 0, t = null;
    const run = () => { steps[s](); s = (s + 1) % steps.length; t = setTimeout(run, s === 3 ? 3200 : 1500); };
    new IntersectionObserver(([e]) => { clearTimeout(t); if (e.isIntersecting) run(); }, { threshold: 0.3 }).observe(phone);
  }

  /* ---------- Meet Blu: questions appear, Blu listens, thinks, has an idea ---------- */
  const chat = $('[data-chat]');
  if (chat) {
    const bubbles = $$('[data-bubble]', chat);
    const typing = $('[data-typing]', chat);
    const poses = $$('.blu-buddy img', chat);
    const pose = n => poses.forEach((p, k) => p.classList.toggle('is-on', k === n));
    if (reduce) { bubbles.forEach(b => b.classList.add('is-on')); }
    else {
      let t = [], running = false;
      const later = (fn, ms) => t.push(setTimeout(fn, ms));
      const play = () => {
        running = true;
        bubbles.forEach(b => b.classList.remove('is-on')); typing.classList.remove('is-on'); pose(0);
        bubbles.forEach((b, k) => {
          const at = 600 + k * 2400;
          later(() => { pose(1); typing.classList.add('is-on'); }, at);
          later(() => { typing.classList.remove('is-on'); b.classList.add('is-on'); pose(2); }, at + 1100);
          later(() => pose(3), at + 1900);
        });
        later(() => { pose(0); }, 600 + bubbles.length * 2400 + 600);
        later(play, 600 + bubbles.length * 2400 + 4200);
      };
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running) play();
        if (!e.isIntersecting) { t.forEach(clearTimeout); t = []; running = false; }
      }, { threshold: 0.35 }).observe(chat);
    }
  }

  /* ---------- Founder photo fallback ---------- */
  const founder = $('[data-founder]');
  if (founder) {
    const img = $('img', founder);
    const fail = () => founder.classList.add('no-photo');
    if (img.complete && !img.naturalWidth) fail(); else img.addEventListener('error', fail);
  }

  /* ---------- Evidence: path fills with scroll, stops light up ---------- */
  const pathBox = $('[data-path]');
  if (pathBox) {
    const fillPath = $('.fillpath', pathBox);
    const len = fillPath.getTotalLength();
    pathBox.style.setProperty('--len', len);
    const stops = $$('.stop');
    const onScroll = () => {
      const r = pathBox.getBoundingClientRect();
      const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)));
      pathBox.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
      stops.forEach((s, k) => s.classList.toggle('is-lit', p >= k / (stops.length - 1) - 0.02));
    };
    addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
    onScroll();
  }

  /* ---------- Button ink ripple ---------- */
  if (!reduce) {
    document.addEventListener('pointerdown', e => {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 2.2;
      const ink = document.createElement('span');
      ink.className = 'ink';
      ink.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      btn.appendChild(ink);
      ink.addEventListener('animationend', () => ink.remove());
    });
  }

  /* ---------- Forms: friendly validation, consent required ---------- */
  $$('form[data-signup], form[data-enquiry]').forEach(form => {
    const msg = $('[data-msg]', form);
    form.addEventListener('input', () => { msg.textContent = ''; });
    form.addEventListener('change', () => { msg.textContent = ''; });
    form.addEventListener('submit', e => {
      const email = $('input[type="email"]', form);
      const consent = $('input[name="consent"]', form);
      let problem = '';
      if (!email.value.trim() || !email.checkValidity()) problem = 'That email doesn’t look quite right. Mind checking it?';
      else if (consent && !consent.checked) problem = 'Please tick the box so we know it’s okay to email you.';
      if (problem) {
        e.preventDefault();
        msg.textContent = problem;
        const target = problem.includes('email') ? email : consent;
        target.focus();
        if (!reduce) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); }
      }
      if (problem) return;
      // No email provider is connected yet. Go to the thank-you page without putting
      // anything the person typed into the URL. Replace this with the provider's API call.
      e.preventDefault();
      window.location.href = form.getAttribute('action');
    });
  });

  /* ---------- Footer: gentle parallax on the heart artwork ---------- */
  const par = $('[data-parallax]');
  if (par && !reduce) {
    const box = par.parentElement;
    const move = () => {
      const r = box.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) par.style.transform = `translate3d(0,${(r.top * -0.12).toFixed(1)}px,0) scale(1.15)`;
    };
    addEventListener('scroll', () => requestAnimationFrame(move), { passive: true });
    move();
  }

  /* ---------- Active nav link ---------- */
  const links = $$('.nav a[href^="#"]');
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => { const a = map.get(e.target.id); if (a) a.setAttribute('aria-current', e.isIntersecting ? 'true' : 'false'); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) secIO.observe(s); });
})();
