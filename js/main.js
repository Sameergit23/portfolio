/* =====================================================================
   PORTFOLIO — shared interactions
   Custom cursor · menu overlay · scroll reveal · project preview
   Vanilla JS, no dependencies.
   ===================================================================== */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ---------- Custom cursor ---------- */
  if (!isTouch) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (dot && ring) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;

      window.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      });

      const loop = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);

      // grow ring over interactive elements
      const hoverables = 'a, button, .work-item, .teaser-card, .skill-cell, .contact-card, input, textarea, .big-mail';
      document.querySelectorAll(hoverables).forEach((el) => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
      });
    }
  }

  /* ---------- Hero kinetic name ---------- */
  (function heroKinetic() {
    const title = document.querySelector('.hero__title[data-hero]');
    if (!title) return;

    // split each word into per-letter spans (.char > .char-in)
    const words = title.querySelectorAll('.word');
    let idx = 0;
    const chars = [];
    words.forEach((word) => {
      const isOutline = word.classList.contains('outline');
      const isDot = word.classList.contains('dot');
      const text = word.textContent;
      word.textContent = '';
      for (const ch of text) {
        const outer = document.createElement('span');
        outer.className = 'char';
        const inner = document.createElement('span');
        inner.className = 'char-in';
        inner.textContent = ch === ' ' ? ' ' : ch;
        inner.style.setProperty('--i', idx++);
        outer.appendChild(inner);
        word.appendChild(outer);
        chars.push({ inner, outer, isOutline, isDot });
      }
    });

    // touch / reduced-motion: keep the entrance cascade, skip the live interaction
    if (isTouch || prefersReduced) return;

    const entranceMs = idx * 45 + 950;
    setTimeout(() => {
      title.classList.add('kinetic');

      let centers = [];
      let needMeasure = true;
      const measure = () => {
        centers = chars.map((c) => {
          const r = c.outer.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        });
        needMeasure = false;
      };
      window.addEventListener('resize', () => { needMeasure = true; });
      window.addEventListener('scroll', () => { needMeasure = true; }, { passive: true });

      let mx = -9999, my = -9999, active = false;
      const hero = title.closest('.hero') || title;
      hero.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; active = true; });
      hero.addEventListener('mouseleave', () => { active = false; });

      const R = 175, LIFT = 38;
      const loop = (t) => {
        if (needMeasure) measure();
        const time = t / 1000;
        for (let i = 0; i < chars.length; i++) {
          const c = chars[i], el = c.inner, ctr = centers[i];
          const idle = Math.sin(time * 1.7 + i * 0.55) * 4;   // gentle always-on float
          let prox = 0;
          if (active && ctr) {
            const d = Math.hypot(ctr.x - mx, ctr.y - my);
            if (d < R) prox = Math.pow(1 - d / R, 1.4);   // softer falloff
          }
          const y = idle - prox * LIFT;
          const scale = 1 + prox * 0.13;
          const wob = Math.sin(time * 2 + i) * prox * 4;
          el.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + scale.toFixed(3) + ') rotate(' + wob.toFixed(2) + 'deg)';
          if (prox > 0.03) {
            if (c.isOutline) el.style.color = 'rgba(255,74,28,' + prox.toFixed(3) + ')';
            else if (!c.isDot) el.style.color = 'rgb(' + Math.round(20 + 235 * prox) + ',' + Math.round(18 + 56 * prox) + ',' + Math.round(16 + 12 * prox) + ')';
          } else if (!c.isDot) {
            el.style.color = '';
          }
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }, entranceMs);
  })();

  /* ---------- Menu overlay ---------- */
  const overlay = document.querySelector('.overlay');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');

  const openMenu = () => {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Inject "Play" link into menu + footer (fun section) ---------- */
  (function () {
    const isPlay = /\/play\.html$/.test(location.pathname);
    const nav = document.querySelector('.menu-nav');
    if (nav && !nav.querySelector('a[href="play.html"]')) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = 'play.html';
      if (isPlay) a.className = 'current';
      a.innerHTML = '<span class="idx">06</span>Play';
      li.appendChild(a);
      nav.appendChild(li);
    }
    const footContact = document.querySelector('.foot-grid a[href="contact.html"]');
    if (footContact && !document.querySelector('.foot-grid a[href="play.html"]')) {
      const pa = document.createElement('a');
      pa.href = 'play.html'; pa.textContent = 'Play';
      footContact.insertAdjacentElement('afterend', pa);
    }
  })();

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal, .mask');
  if (reveals.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* ---------- Project hover preview (work page) ---------- */
  const preview = document.querySelector('.w-preview');
  const previewInner = preview ? preview.querySelector('.w-preview__inner') : null;
  if (preview && previewInner && !isTouch) {
    let px = 0, py = 0, tx = 0, ty = 0, active = false;

    document.querySelectorAll('.work-item').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        active = true;
        preview.classList.add('show');
        const grad = item.getAttribute('data-grad') || 'linear-gradient(135deg,#141210,#FF4A1C)';
        const label = item.getAttribute('data-label') || '';
        previewInner.style.background = grad;
        previewInner.textContent = label;
      });
      item.addEventListener('mouseleave', () => {
        active = false;
        preview.classList.remove('show');
      });
    });

    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });

    const previewLoop = () => {
      px += (tx - px) * 0.12;
      py += (ty - py) * 0.12;
      if (active) preview.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%) scale(1)`;
      requestAnimationFrame(previewLoop);
    };
    requestAnimationFrame(previewLoop);
  }

  /* ---------- Year auto-fill ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Gallery (Aristide-style filmstrip + lightbox) ---------- */
  const strip = document.querySelector('.g-strip');
  if (strip) {
    const tiles = Array.from(strip.querySelectorAll('.g-tile'));

    /* drag-to-scroll (mouse only — touch uses native horizontal scroll).
       Pointer capture is taken ONLY after a real drag begins, so a plain
       click still lands on the tile and opens the lightbox. */
    let isDown = false, startX = 0, startScroll = 0, moved = false, captured = false;
    strip.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      isDown = true; moved = false; captured = false;
      startX = e.clientX; startScroll = strip.scrollLeft;
    });
    strip.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) {
        moved = true;
        if (!captured) {
          strip.classList.add('dragging');
          try { strip.setPointerCapture(e.pointerId); } catch (err) {}
          captured = true;
        }
        strip.scrollLeft = startScroll - dx;
      }
    });
    const endDrag = () => { isDown = false; captured = false; strip.classList.remove('dragging'); };
    strip.addEventListener('pointerup', endDrag);
    strip.addEventListener('pointercancel', endDrag);
    strip.addEventListener('pointerleave', endDrag);

    /* vertical wheel scrolls the strip horizontally */
    strip.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        strip.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });

    /* progress bar */
    const bar = document.querySelector('.g-progress span');
    const updateProg = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      const p = max > 0 ? strip.scrollLeft / max : 0;
      if (bar) bar.style.width = (p * 100) + '%';
    };
    strip.addEventListener('scroll', updateProg, { passive: true });
    updateProg();

    /* reveal tiles as they enter the strip viewport */
    if (!prefersReduced && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { root: strip, threshold: 0.2 });
      tiles.forEach((t) => io.observe(t));
    } else {
      tiles.forEach((t) => t.classList.add('in'));
    }

    /* "View" cursor label */
    const cv = document.querySelector('.cursor-view');
    if (cv && !isTouch) {
      window.addEventListener('mousemove', (e) => {
        cv.style.left = e.clientX + 'px';
        cv.style.top = e.clientY + 'px';
      });
      tiles.forEach((t) => {
        t.addEventListener('mouseenter', () => cv.classList.add('show'));
        t.addEventListener('mouseleave', () => cv.classList.remove('show'));
      });
    }

    /* lightbox */
    const lb = document.querySelector('.lightbox');
    if (lb) {
      const lbMedia = lb.querySelector('.lb-media');
      const lbIdx = lb.querySelector('.lb-idx');
      const lbTitle = lb.querySelector('.lb-title');
      const lbMeta = lb.querySelector('.lb-meta');
      const lbDesc = lb.querySelector('.lb-desc');
      const lbTags = lb.querySelector('.lb-tags');

      const openLB = (t) => {
        const grad = t.getAttribute('data-grad') || '';
        const num = t.getAttribute('data-num') || '';
        const img = t.querySelector('.g-media img');
        if (img) {
          lbMedia.innerHTML = '';
          lbMedia.appendChild(img.cloneNode(true));
          lbMedia.style.background = '';
        } else {
          lbMedia.style.background = grad;
          lbMedia.innerHTML = '<span class="g-num">' + num + '</span>';
        }
        lbIdx.textContent = '(' + (t.getAttribute('data-idx') || '') + ')';
        lbTitle.textContent = t.getAttribute('data-title') || '';
        lbDesc.textContent = t.getAttribute('data-desc') || '';
        lbMeta.innerHTML = '';
        (t.getAttribute('data-meta') || '').split('·').forEach((part) => {
          part = part.trim();
          if (part) { const s = document.createElement('span'); s.textContent = part; lbMeta.appendChild(s); }
        });
        lbTags.innerHTML = '';
        (t.getAttribute('data-tags') || '').split(',').forEach((tag) => {
          tag = tag.trim();
          if (tag) { const s = document.createElement('span'); s.textContent = tag; lbTags.appendChild(s); }
        });
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      };
      const closeLB = () => {
        lb.classList.remove('open');
        lb.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      };

      tiles.forEach((t) => {
        t.addEventListener('click', (e) => {
          e.preventDefault();
          if (moved) return;   // was a drag, not a click
          openLB(t);
        });
      });
      lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
      const closeBtn = lb.querySelector('[data-lb-close]');
      if (closeBtn) closeBtn.addEventListener('click', closeLB);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });
    }
  }

  /* ---------- Honour page: photo viewer + auto-populated grid ---------- */
  const photoLb = document.querySelector('.photo-lightbox');
  if (photoLb) {
    const pImg = photoLb.querySelector('.photo-lightbox__img');
    const capFrame = photoLb.querySelector('.cap-frame');
    const capTop = photoLb.querySelector('.cap-top');
    const capLeft = photoLb.querySelector('.cap-left');
    const capRight = photoLb.querySelector('.cap-right');
    const capBottom = photoLb.querySelector('.cap-bottom');

    const openPhoto = (src, alt, caption, index, total) => {
      pImg.src = src; pImg.alt = alt || '';
      if (capFrame) {
        capTop.innerHTML = 'SAGE · Academics Excellence <b>Awards</b>';
        capLeft.textContent = 'Moment ' + String(index || 1).padStart(2, '0') + ' / ' + String(total || 1).padStart(2, '0');
        capRight.textContent = 'SAGE University · Indore · 2025';
        // main caption, word by word with mixed styling
        capBottom.innerHTML = '';
        (caption || '').split(/\s+/).filter(Boolean).forEach((word, wi) => {
          const s = document.createElement('span');
          s.className = 'w' + (wi % 4 === 1 ? ' accent' : (wi % 4 === 3 ? ' outline' : ''));
          s.style.setProperty('--wi', wi);
          s.textContent = word;
          capBottom.appendChild(s);
          capBottom.appendChild(document.createTextNode(' '));
        });
        // retrigger the entrance animation each open
        capFrame.classList.remove('show');
        void capFrame.offsetWidth;
        capFrame.classList.add('show');
      }
      photoLb.classList.add('open');
      photoLb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closePhoto = () => {
      photoLb.classList.remove('open');
      if (capFrame) capFrame.classList.remove('show');
      photoLb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    photoLb.addEventListener('click', (e) => { if (e.target === photoLb) closePhoto(); });
    const pc = photoLb.querySelector('[data-photo-close]');
    if (pc) pc.addEventListener('click', closePhoto);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePhoto(); });

    // build a scattered collage: probe assets/honour/1, 2, 3 … then place them
    // at varied sizes / rotations with overlap, connected by a thread line.
    const scatter = document.getElementById('honourGrid');
    const honourEmpty = document.getElementById('honourEmpty');
    if (scatter) {
      if (honourEmpty) honourEmpty.style.display = 'none';
      const exts = ['jpg', 'jpeg', 'png', 'webp'];
      const NS = 'http://www.w3.org/2000/svg';
      const firstWorking = (base) => new Promise((resolve) => {
        let i = 0;
        const attempt = () => {
          if (i >= exts.length) { resolve(null); return; }
          const url = base + '.' + exts[i++];
          const im = new Image();
          im.onload = () => resolve({ url: url, w: im.naturalWidth, h: im.naturalHeight });
          im.onerror = attempt;
          im.src = url;
        };
        attempt();
      });
      // stable pseudo-random per index (so relayouts don't jump around)
      const rnd = (i, seed) => { const x = Math.sin((i + 1) * seed) * 10000; return x - Math.floor(x); };

      (async () => {
        const items = [];
        let n = 1;
        while (n <= 40) {
          const res = await firstWorking('assets/honour/' + n);
          if (!res) break;
          items.push(res); n++;
        }
        if (items.length === 0) { if (honourEmpty) honourEmpty.style.display = ''; return; }
        if (honourEmpty) honourEmpty.style.display = 'none';

        // thread line + node dots (behind the photos)
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'moments-lines');
        const poly = document.createElementNS(NS, 'polyline');
        svg.appendChild(poly);
        const dots = items.map(() => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3'); svg.appendChild(c); return c; });
        scatter.appendChild(svg);

        // captions (JSON) mapped to photos in order
        let captions = [];
        const capEl = document.getElementById('momentCaptions');
        if (capEl) { try { captions = JSON.parse(capEl.textContent); } catch (e) { captions = []; } }

        const els = items.map((it, i) => {
          const cap = captions[i] || '';
          const a = document.createElement('a');
          a.className = 'moment'; a.href = it.url;
          const img = document.createElement('img'); img.src = it.url; img.alt = cap || ('Award moment ' + (i + 1));
          a.appendChild(img);
          a.addEventListener('click', (e) => { e.preventDefault(); openPhoto(it.url, img.alt, cap, i + 1, items.length); });
          scatter.appendChild(a);
          return a;
        });

        const layout = () => {
          const W = scatter.clientWidth;
          const cols = W >= 880 ? 3 : 2;
          const cellW = W / cols;
          const rowGap = cellW * 0.72;
          let maxBottom = 0;
          const pts = [];
          els.forEach((el, i) => {
            const it = items[i];
            const aspect = (it.w / it.h) || 1;
            const col = i % cols, row = Math.floor(i / cols);
            const width = Math.min(cellW * (0.7 + rnd(i, 12.9) * 0.28), cellW * 0.98);
            const height = width / aspect;
            const jx = (rnd(i, 78.2) - 0.5) * cellW * 0.24;
            const jy = (rnd(i, 37.7) - 0.5) * rowGap * 0.4;
            let x = col * cellW + (cellW - width) / 2 + jx;
            x = Math.max(0, Math.min(x, W - width));
            const y = row * rowGap + jy + 14;
            const rot = (rnd(i, 4.4) - 0.5) * 15; // ±7.5deg
            el.style.left = x.toFixed(1) + 'px';
            el.style.top = y.toFixed(1) + 'px';
            el.style.width = width.toFixed(1) + 'px';
            el.style.setProperty('--rot', rot.toFixed(2) + 'deg');
            el.style.setProperty('--z', i + 1);
            const cx = x + width / 2, cy = y + height / 2;
            pts.push(cx.toFixed(1) + ',' + cy.toFixed(1));
            dots[i].setAttribute('cx', cx.toFixed(1));
            dots[i].setAttribute('cy', cy.toFixed(1));
            maxBottom = Math.max(maxBottom, y + height);
          });
          const H = maxBottom + 24;
          scatter.style.height = H + 'px';
          svg.setAttribute('width', W); svg.setAttribute('height', H);
          svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
          poly.setAttribute('points', pts.join(' '));
        };
        layout();
        let rt;
        window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 180); });
      })();
    }
  }

  /* ---------- Contact form (no backend — mailto fallback) ---------- */
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = encodeURIComponent(data.get('name') || '');
      const msg = encodeURIComponent(data.get('message') || '');
      const from = encodeURIComponent(data.get('email') || '');
      const to = form.getAttribute('data-email') || 'sameerakhtarme@gmail.com';
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name') || 'someone'}`);
      const body = `Name: ${name}%0D%0AEmail: ${from}%0D%0A%0D%0A${msg}`;
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.textContent = 'Opening mail…';
    });
  }
})();
