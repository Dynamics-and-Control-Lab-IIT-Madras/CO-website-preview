document.documentElement.classList.add('js');

// Mobile menu
const sidebar = document.querySelector('.sidebar');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(sidebar.classList.toggle('is-open')));
});

// Home page slideshow
const show = document.querySelector('.slideshow');
if (show) {
  const slides = [...show.querySelectorAll('.slide')];
  const dots = [...show.querySelectorAll('.dot')];
  const pause = show.querySelector('.slide-pause');
  let current = 0;
  let timer = null;

  const go = (n) => {
    slides[current].classList.remove('is-active');
    dots[current].removeAttribute('aria-current');
    current = n % slides.length;
    slides[current].classList.add('is-active');
    dots[current].setAttribute('aria-current', 'true');
  };
  const play = (on) => {
    clearInterval(timer);
    timer = on ? setInterval(() => go(current + 1), 5000) : null;
    pause.textContent = on ? 'Pause' : 'Play';
  };

  dots.forEach((dot, n) => dot.addEventListener('click', () => { go(n); play(false); }));
  pause.addEventListener('click', () => play(!timer));
  show.querySelector('.slide-controls').hidden = false;
  play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// Search page
const results = document.querySelector('#results');
if (results) {
  const status = document.querySelector('#search-status');
  const query = (new URLSearchParams(location.search).get('q') || '').trim();
  // Lower case, without accents or punctuation, so "MTech" also finds "M.Tech"
  const clean = (text) => text.normalize('NFD').replace(/[\u0300-\u036f.'’]/g, '').toLowerCase();
  const words = clean(query).split(/[\s,]+/).filter(Boolean);
  document.querySelector('.search input').value = query;

  const addResult = (item) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    const kind = document.createElement('span');
    const text = document.createElement('p');
    link.href = item.url;
    link.textContent = item.title;
    kind.className = 'kind';
    kind.textContent = item.kind;
    text.textContent = item.text.length > 180 ? `${item.text.slice(0, 180)}…` : item.text;
    li.append(link, kind, text);
    results.append(li);
  };

  const search = async () => {
    if (!words.length) {
      status.textContent = 'Type a name, topic or course in the search box.';
      return;
    }
    try {
      const response = await fetch(results.dataset.index);
      if (!response.ok) throw new Error(response.status);
      const items = await response.json();
      const inTitle = (item) => words.every((word) => clean(item.title).includes(word));
      const found = items
        .filter((item) => words.every((word) => clean(`${item.title} ${item.kind} ${item.text}`).includes(word)))
        .sort((a, b) => inTitle(b) - inTitle(a));
      status.textContent = `${found.length} ${found.length === 1 ? 'result' : 'results'} for "${query}"`;
      found.forEach(addResult);
    } catch {
      status.textContent = 'Search is not available right now. Please use the menu.';
    }
  };
  search();
}
