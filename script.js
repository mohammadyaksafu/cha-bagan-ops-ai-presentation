// CHA-BAGAN OPS AI presentation engine: scale-to-fit, keyboard/touch navigation, chapters, count-ups.
(() => {
  const deck = document.getElementById('deck');
  const slides = [...document.querySelectorAll('.slide')];
  const bar = document.getElementById('bar');
  const prog = document.getElementById('prog');
  const count = document.getElementById('count');
  const chapterBtns = [...document.querySelectorAll('#chapters button')];
  let cur = -1;

  // split .words titles into animated words (keeps <br> and inline elements whole)
  document.querySelectorAll('.words').forEach(el => {
    let w = 0;
    const out = document.createDocumentFragment();
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { out.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--w', w++); out.appendChild(s);
        });
      } else if (n.nodeName === 'BR') {
        out.appendChild(n.cloneNode());
      } else {
        const s = document.createElement('span'); s.appendChild(n.cloneNode(true)); s.style.setProperty('--w', w++); out.appendChild(s);
      }
    });
    el.textContent = ''; el.appendChild(out);
  });

  function fit() {
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    deck.style.setProperty('--s', s);
  }

  function countUp(slide) {
    slide.querySelectorAll('[data-count]').forEach(el => {
      const end = +el.dataset.count, t0 = performance.now() + 500, dur = 1400;
      el.textContent = '0';
      const tick = now => {
        const p = Math.min(Math.max((now - t0) / dur, 0), 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1 && slide.classList.contains('active')) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur) return;
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === i);
      s.classList.toggle('past', k < i);
    });
    cur = i;
    const s = slides[i];
    bar.classList.toggle('on-light', s.classList.contains('light') || s.classList.contains('accent'));
    prog.style.width = ((i + 1) / slides.length * 100) + '%';
    count.textContent = `${i + 1} / ${slides.length}`;
    const ch = +s.dataset.chapter;
    chapterBtns.forEach((b, k) => b.classList.toggle('on', k === ch));
    history.replaceState(null, '', '#' + (i + 1));
    countUp(s);
  }

  const next = () => go(cur + 1), prev = () => go(cur - 1);
  document.getElementById('next').onclick = next;
  document.getElementById('prev').onclick = prev;
  chapterBtns.forEach(b => b.onclick = () => go(slides.findIndex(s => s.dataset.chapter === b.dataset.go)));

  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'f' || e.key === 'F') {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    }
  });

  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    tx = null;
  });

  window.addEventListener('resize', fit);
  window.addEventListener('hashchange', () => go((parseInt(location.hash.slice(1), 10) || 1) - 1));
  fit();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
