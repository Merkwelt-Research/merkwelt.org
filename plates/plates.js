(() => {
  const plates = Array.from(document.querySelectorAll('figure.plate'));
  if (!plates.length) return;

  const lb = document.createElement('div');
  lb.className = 'lb-backdrop';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Full-resolution plate viewer');
  lb.innerHTML = `
    <button class="lb-close" type="button" aria-label="Close viewer">Esc · Close</button>
    <div class="lb-stage">
      <button class="lb-nav lb-prev" type="button" aria-label="Previous plate">&#8592;</button>
      <img src="" alt="">
      <button class="lb-nav lb-next" type="button" aria-label="Next plate">&#8594;</button>
    </div>
    <div class="lb-bar">
      <div>
        <span class="lb-title"></span>
        <span class="lb-sub"></span>
      </div>
      <div class="lb-right">
        <span class="lb-count"></span>
        <a class="lb-raw" href="" target="_blank" rel="noopener">Open full PNG &#8599;</a>
      </div>
    </div>
  `;
  document.body.appendChild(lb);

  const imgEl = lb.querySelector('.lb-stage img');
  const titleEl = lb.querySelector('.lb-title');
  const subEl = lb.querySelector('.lb-sub');
  const countEl = lb.querySelector('.lb-count');
  const rawEl = lb.querySelector('.lb-raw');
  let cur = -1;

  function show(idx) {
    cur = (idx + plates.length) % plates.length;
    const fig = plates[cur];
    const img = fig.querySelector('img');
    const id = fig.querySelector('.plate-id')?.textContent || '';
    const title = fig.querySelector('.cap-title')?.textContent || img.alt || '';
    const meta = fig.querySelector('.cap-meta')?.textContent || '';
    imgEl.src = img.currentSrc || img.src;
    imgEl.alt = img.alt || title;
    titleEl.textContent = (id ? id + ' · ' : '') + title;
    subEl.textContent = meta;
    countEl.textContent = `${cur + 1} / ${plates.length}`;
    rawEl.href = img.getAttribute('src');
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    cur = -1;
  }

  plates.forEach((fig, idx) => {
    const btn = fig.querySelector('.plate-frame');
    const zoom = fig.querySelector('.js-zoom');
    if (btn) btn.addEventListener('click', () => show(idx));
    if (zoom) zoom.addEventListener('click', () => show(idx));
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (ev) => {
    if (ev.target === lb || ev.target === lb.querySelector('.lb-stage')) close();
  });

  window.addEventListener('keydown', (ev) => {
    if (cur === -1) return;
    if (ev.key === 'Escape') close();
    else if (ev.key === 'ArrowLeft') show(cur - 1);
    else if (ev.key === 'ArrowRight') show(cur + 1);
  });
})();
