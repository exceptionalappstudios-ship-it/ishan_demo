/* ISHAN site — rendering + interactions.
   Security notes: all content is written with textContent / attributes
   (no innerHTML), video IDs are validated before they reach a URL, and
   every outbound link opens with rel="noopener noreferrer". */
(function () {
  'use strict';

  const { CONFIG, LISTEN, PROFILES, RELEASES, VIDEOS, SHORTS } = window;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const SVGNS = 'http://www.w3.org/2000/svg';
  const YT_ID = /^[A-Za-z0-9_-]{11}$/;
  const SAFE_URL = /^https:\/\/[^\s"'<>]+$/;

  /* ---------- tiny DOM helpers ---------- */
  function el(tag, attrs, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    for (const kid of kids.flat()) if (kid != null) node.append(kid);
    return node;
  }
  function icon(name) {
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVGNS, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.append(use);
    return svg;
  }
  function extLink(url, attrs, ...kids) {
    if (!SAFE_URL.test(url)) return el('span', attrs, ...kids);
    return el('a', { href: url, target: '_blank', rel: 'noopener noreferrer', ...attrs }, ...kids);
  }
  const thumb = (id, size = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
  const fmtK = n => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(n));

  /* ---------- global links + stats ---------- */
  const HREFS = { subscribe: CONFIG.subscribeUrl, instagram: CONFIG.instagram, channel: CONFIG.youtubeChannel + '/videos' };
  $$('[data-href]').forEach(a => {
    const url = HREFS[a.dataset.href];
    if (url && SAFE_URL.test(url)) a.href = url;
  });
  $$('[data-stat="subs"]').forEach(n => (n.textContent = fmtK(CONFIG.subscribers)));
  $$('[data-stat="asof"]').forEach(n => (n.textContent = 'as of ' + CONFIG.statsAsOf));
  const year = $('#year'); if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- player ---------- */
  const player = $('#player');
  const frame = $('#player-frame');
  let queue = [];
  let qi = 0;

  function openPlayer(list, index, vertical) {
    queue = list.filter(v => YT_ID.test(v.id));
    if (!queue.length) return;
    qi = Math.max(0, Math.min(index, queue.length - 1));
    player.classList.toggle('is-vertical', !!vertical);
    loadCurrent();
    if (!player.open) player.showModal();
  }
  function loadCurrent() {
    const v = queue[qi];
    frame.replaceChildren(el('iframe', {
      src: `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&playsinline=1${CONFIG.autoplay ? '&autoplay=1' : ''}`,
      title: v.title,
      allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
      allowfullscreen: true,
      referrerpolicy: 'strict-origin-when-cross-origin',
      loading: 'eager'
    }));
    $('#player-title').textContent = v.title;
    $('#player-yt').href = `https://www.youtube.com/watch?v=${v.id}`;
    $('#player-prev').disabled = qi === 0;
    $('#player-next').disabled = qi === queue.length - 1;
  }
  function closePlayer() { if (player.open) player.close(); }
  player.addEventListener('close', () => frame.replaceChildren());
  player.addEventListener('click', e => { if (e.target === player) closePlayer(); });
  $('#player-close').addEventListener('click', closePlayer);
  $('#player-prev').addEventListener('click', () => { if (qi > 0) { qi--; loadCurrent(); } });
  $('#player-next').addEventListener('click', () => { if (qi < queue.length - 1) { qi++; loadCurrent(); } });

  // Static buttons in the markup (hero, feature, interview)
  $$('[data-play]').forEach(b => b.addEventListener('click', () =>
    openPlayer([{ id: b.dataset.play, title: b.dataset.title || 'ISHAN' }], 0)));

  /* ---------- 01 latest drops ---------- */
  const releaseQueue = RELEASES.filter(r => r.yt).map(r => ({ id: r.yt, title: r.title }));
  function coverFig(r, size) {
    return el('span', { class: 'cover' },
      el('img', { src: `assets/img/art/${r.art}.jpg`, width: 700, height: 700, alt: `${r.title} cover art`, loading: 'lazy', decoding: 'async' }),
      el('span', { class: 'cover__play', 'aria-hidden': 'true' }, icon('play')));
  }
  const drops = $('#drops');
  RELEASES.slice(1, 7).forEach(r => {
    const btn = el('button', { type: 'button', 'aria-label': `Play ${r.title}` },
      coverFig(r),
      el('span', { class: 'drop__t', text: r.title }),
      el('span', { class: 'drop__m', text: `${r.type} · ${r.year}` }));
    btn.addEventListener('click', () => openPlayer(releaseQueue, releaseQueue.findIndex(q => q.id === r.yt)));
    drops.append(el('li', { class: 'drop reveal' }, btn));
  });

  /* ---------- 02 moods + video library ---------- */
  const KIND = {
    video: ['Official video', 'var(--amber)'], lyric: ['Lyric video', 'var(--sky)'], live: ['Live', 'var(--ember)'],
    acoustic: ['Acoustic', 'var(--fern)'], cover: ['Cover', 'var(--paper)'], bts: ['Behind the song', 'var(--dusk)'], lesson: ['Guitar lesson', 'var(--fern)']
  };
  const MUSIC = v => v.kind !== 'bts' && v.kind !== 'lesson';
  const MOODS = [
    { key: 'all', label: 'Everything', e: '🎧', c: 'var(--paper)', line: 'All the music, newest first.', test: MUSIC },
    { key: 'happy', label: 'Crazy happy', e: '☀️', c: 'var(--amber)', line: 'Sunny-day songs for tram windows and good weather.', test: v => v.moods.includes('happy') },
    { key: 'feels', label: 'In my feelings', e: '💙', c: 'var(--sky)', line: 'For when you need a song to sit with you.', test: v => v.moods.includes('feels') },
    { key: 'night', label: 'Late-night drive', e: '🌙', c: 'var(--dusk)', line: 'Headphones on, streetlights passing.', test: v => v.moods.includes('night') },
    { key: 'live', label: 'Live & looped', e: '🎸', c: 'var(--ember)', line: 'Street corners, loop pedals and real rooms.', test: v => v.kind === 'live' },
    { key: 'acoustic', label: 'Unplugged', e: '🍃', c: 'var(--fern)', line: 'Stripped back. Just a guitar and the song.', test: v => v.kind === 'acoustic' },
    { key: 'cover', label: 'Covers', e: '🎙️', c: 'var(--paper)', line: 'Songs I love, done my way.', test: v => v.kind === 'cover' },
    { key: 'bts', label: 'Behind the song', e: '🎬', c: 'var(--dusk)', line: 'Making-of films and long chats about where the songs come from.', test: v => v.kind === 'bts' },
    { key: 'lesson', label: 'Learn it on guitar', e: '🎓', c: 'var(--fern)', line: 'Grab a guitar. Here’s how to play them.', test: v => v.kind === 'lesson' }
  ];
  const PAGE = 12;
  let current = MOODS[0];
  let shown = PAGE;
  let filtered = [];

  const chips = $('#mood-chips');
  MOODS.forEach(m => {
    const count = VIDEOS.filter(m.test).length;
    if (!count) return;
    const b = el('button', { type: 'button', class: 'mood', 'aria-pressed': m === current ? 'true' : 'false', 'data-mood': m.key },
      el('span', { class: 'mood__e', 'aria-hidden': 'true', text: m.e }),
      el('span', { text: m.label }),
      el('span', { class: 'mood__n', text: String(count) }));
    b.style.setProperty('--c', m.c);
    b.addEventListener('click', () => setMood(m));
    chips.append(b);
  });

  function videoCard(v, i) {
    const [kLabel, kColor] = KIND[v.kind] || KIND.video;
    const kind = el('span', { class: 'kind', text: kLabel });
    kind.style.setProperty('--c', kColor);
    const btn = el('button', { type: 'button', 'aria-label': `Play ${v.title}` },
      el('span', { class: 'thumb' },
        el('img', { src: thumb(v.id), width: 480, height: 360, alt: '', loading: 'lazy', decoding: 'async' }),
        v.dur ? el('span', { class: 'thumb__dur', text: v.dur }) : null,
        el('span', { class: 'thumb__play', 'aria-hidden': 'true' }, el('span', {}, icon('play')))),
      el('span', { class: 'vcard__meta' }, kind, v.views ? el('span', { text: `${v.views} views` }) : null),
      el('span', { class: 'vcard__t', text: v.title }));
    btn.addEventListener('click', () => openPlayer(filtered, i));
    return el('li', { class: 'vcard' }, btn);
  }

  function renderGrid() {
    const grid = $('#vgrid');
    grid.replaceChildren(...filtered.slice(0, shown).map(videoCard));
    const more = $('#more');
    more.hidden = shown >= filtered.length;
    $('#mood-count').textContent = `${filtered.length} video${filtered.length === 1 ? '' : 's'}`;
  }
  function setMood(m) {
    current = m;
    shown = PAGE;
    filtered = VIDEOS.filter(m.test);
    $$('.mood', chips).forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === m.key ? 'true' : 'false'));
    $('#mood-line').textContent = m.line;
    renderGrid();
  }
  $('#more').addEventListener('click', () => {
    const first = shown;
    shown += PAGE;
    renderGrid();
    const next = $$('#vgrid .vcard button')[first];
    if (next) next.focus({ preventScroll: true });
  });
  setMood(current);

  /* ---------- 03 street sessions ---------- */
  const rail = $('#rail');
  const shortQueue = SHORTS.map(s => ({ id: s.id, title: s.title }));
  SHORTS.forEach((s, i) => {
    if (!YT_ID.test(s.id)) return;
    const btn = el('button', { type: 'button', 'aria-label': `Play short: ${s.title}` },
      el('img', { src: thumb(s.id, 'oar2'), width: 405, height: 720, alt: '', loading: 'lazy', decoding: 'async' }),
      el('span', { class: 'short__play', 'aria-hidden': 'true' }, icon('play')),
      el('span', { class: 'short__cap', text: s.title }));
    btn.addEventListener('click', () => openPlayer(shortQueue, i, true));
    rail.append(el('li', { class: 'short' }, btn));
  });
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => {
    const step = rail.clientWidth * 0.8 * Number(b.dataset.rail);
    rail.scrollBy({ left: step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  /* ---------- 04 discography ---------- */
  const disco = $('#disco');
  function renderDisco(filter) {
    const list = RELEASES.filter(r => filter === 'all' || (filter === 'long' ? r.type !== 'Single' : r.type === filter));
    disco.replaceChildren(...list.map(r => {
      const long = r.type !== 'Single';
      const btn = el('button', { type: 'button', class: 'rel__btn', 'aria-label': `Watch ${r.title}` },
        coverFig(r),
        el('span', { class: 'rel__t', text: r.title }));
      btn.addEventListener('click', () => openPlayer(releaseQueue, releaseQueue.findIndex(q => q.id === r.yt)));
      return el('li', { class: 'rel' + (long ? ' rel--long' : '') },
        r.tag ? el('span', { class: 'tag rel__tag', text: r.tag }) : null,
        btn,
        el('div', { class: 'rel__m' },
          el('span', { text: `${r.type} · ${r.year}` }),
          extLink(r.apple, { 'aria-label': `${r.title} on Apple Music` }, icon('apple'), 'Listen')));
    }));
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => x.setAttribute('aria-pressed', x === t ? 'true' : 'false'));
    renderDisco(t.dataset.rel);
  }));
  renderDisco('all');

  /* ---------- 05 listen + profiles ---------- */
  const BRAND = { spotify: '#1ED760', apple: '#FF5A6E', youtube: '#FF5532', ytmusic: '#FF5532', amazon: '#4FD1E8', deezer: '#B9A2FF', tidal: '#F3EBDD', instagram: '#FFB23F', tiktok: '#F3EBDD', discord: '#8C9EFF', mail: '#FFB23F', link: '#A8D5A2' };
  function plateIcon(key) {
    const i = el('span', { class: 'plat__i', 'aria-hidden': 'true' }, icon(key));
    i.style.setProperty('--c', BRAND[key] || 'var(--paper)');
    return i;
  }
  $('#platforms').append(...LISTEN.platforms.map(p => el('li', {},
    extLink(p.url, { class: 'plat', 'aria-label': `Listen to ${LISTEN.release} on ${p.name}` },
      plateIcon(p.key), el('span', { class: 'plat__n', text: p.name }),
      el('span', { class: 'plat__go' }, 'Play', icon('arrow'))))));
  $('#profiles').append(...PROFILES.map(p => el('li', {},
    extLink(p.url, { class: 'prof' },
      plateIcon(p.key),
      el('span', { class: 'prof__t' }, el('strong', { text: p.name }), el('span', { text: p.handle })),
      icon('out')))));
  $('#footer-social').append(...PROFILES.map(p => el('li', {},
    extLink(p.url, { class: 'icon-btn', 'aria-label': `ISHAN on ${p.name}` }, icon(p.key)))));

  /* ---------- 06 support goal + share ---------- */
  const fill = $('#goal-fill');
  const pct = Math.min(100, (CONFIG.subscribers / CONFIG.subscriberGoal) * 100);
  const bar = fill.parentElement;
  bar.setAttribute('aria-valuenow', String(CONFIG.subscribers));
  bar.setAttribute('aria-valuemax', String(CONFIG.subscriberGoal));
  new IntersectionObserver((entries, obs) => {
    if (entries.some(e => e.isIntersecting)) { fill.style.setProperty('width', pct.toFixed(1) + '%'); obs.disconnect(); }
  }, { threshold: 0.4 }).observe(bar);

  $('#share').addEventListener('click', async () => {
    const status = $('#share-status');
    const data = { title: 'ISHAN', text: 'Found an artist you should hear: ISHAN, singer-songwriter from Melbourne.', url: location.href.split('#')[0] };
    try {
      if (navigator.share) { await navigator.share(data); status.textContent = 'Thanks for sharing!'; }
      else { await navigator.clipboard.writeText(data.url); status.textContent = 'Link copied. Paste it to a friend!'; }
    } catch (err) {
      if (err && err.name !== 'AbortError') status.textContent = 'Couldn’t share automatically. Copy the address bar link instead.';
    }
  });

  /* ---------- 07 instagram mosaic (artist's own photos) ---------- */
  ['crazy-happy', 'cycle-of-codependence', 'my-mouth', 'friendly', 'driving-home', 'numbers'].forEach(a =>
    $('#ig-grid').append(el('li', {}, extLink(CONFIG.instagram, { 'aria-label': 'See more photos on Instagram' },
      el('img', { src: `assets/img/art/${a}.jpg`, width: 700, height: 700, alt: '', loading: 'lazy', decoding: 'async' })))));

  /* ---------- nav state, section highlighting, dock, reveal ---------- */
  const nav = $('#nav');
  const dock = $('#dock');
  const hero = $('#top');
  const onScroll = () => {
    nav.classList.toggle('is-solid', window.scrollY > 40);
    dock.classList.toggle('is-on', window.scrollY > hero.offsetHeight * 0.7);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const links = $$('.nav__links a');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); reveal.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.section__head, .feature, .reveal, .goal, .way, .listen__card, .ig').forEach(n => { n.classList.add('reveal'); reveal.observe(n); });
})();
