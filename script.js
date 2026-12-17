// ─────────────── Mobile menu toggle ───────────────
const toggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-nav');

if (toggle && navList) {
  toggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // Close the menu after tapping a link (mobile).
  navList.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navList.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// ─────────────── Active-link scroll spy ───────────────
// Highlights the nav link for the landing-page section in view.
const sections = ['top', 'how', 'between', 'makes', 'who', 'trust', 'beta']
  .map(id => document.getElementById(id))
  .filter(Boolean);

const linkFor = id => document.querySelector(`#primary-nav a[href="index.html#${id}"]`);

if (sections.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('#primary-nav a.active')
          .forEach(a => a.classList.remove('active'));
        const link = linkFor(entry.target.id);
        if (link) link.classList.add('active');
      }
    });
  }, {
    // Trigger when a section sits roughly under the sticky header.
    rootMargin: '-45% 0px -50% 0px',
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));
}

// ─────────────── YouTube links ───────────────
// Paste each beta video's YouTube URL here. A section's "Watch it on YouTube" link
// stays hidden until its URL is filled in.
const VIDEOS = {
  all: 'https://www.youtube.com/playlist?list=PLccq-OGpg6aA', // the whole playlist
  start: 'https://www.youtube.com/watch?v=b0Vtfbs7OCg&list=PLccq-OGpg6aA',        // 0a · Get started
  care: 'https://www.youtube.com/watch?v=dDqrZAsxBko&list=PLccq-OGpg6aA',         // 0b · Look after someone
  prep: 'https://www.youtube.com/watch?v=bA0Ag4EGFvs&list=PLccq-OGpg6aA',         // 1 · Get ready
  check: 'https://www.youtube.com/watch?v=fXkczVUJ4sQ&list=PLccq-OGpg6aA',        // 2 · Check what caidal made
  record: 'https://www.youtube.com/watch?v=6V2av4vYSS8&list=PLccq-OGpg6aA',       // 3 · Capture the visit
  takeaways: 'https://www.youtube.com/watch?v=4PFCrS6o1C8&list=PLccq-OGpg6aA',    // 4 · What did the visit mean?
  mismatch: 'https://www.youtube.com/watch?v=uZayNxPu5gQ&list=PLccq-OGpg6aA',     // 5 · Spot a mismatch, ask the doctor
  hardMessage: 'https://www.youtube.com/watch?v=y7kscxZPIL0&list=PLccq-OGpg6aA',  // 7 · The hard message
  tell: 'https://www.youtube.com/watch?v=YigNrt8Yt-o&list=PLccq-OGpg6aA',         // 8 · Feed caidal
  navigate: 'https://www.youtube.com/watch?v=9aXFZWgNU3Y&list=PLccq-OGpg6aA',     // 15 · Find your way
  todo: 'https://www.youtube.com/watch?v=18wD6CUDSGg&list=PLccq-OGpg6aA',         // 16 · One thing at a time
  visitTodos: 'https://www.youtube.com/watch?v=Dg5w8pFWVro&list=PLccq-OGpg6aA',   // 17 · Ready for the visit
  safe: '',                                                                     // the safety short (paste its YouTube URL)
};

document.querySelectorAll('a[data-video]').forEach(a => {
  // the safety short opens the caidal playlist on YouTube until its own URL is pasted in
  const url = VIDEOS[a.dataset.video] || (a.dataset.video === 'safe' ? VIDEOS.all : '');
  if (url) {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.hidden = false;
  }
});

// ─────────────── Modals ───────────────
function closeModal(m) {
  m.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = document.getElementById(btn.getAttribute('data-modal'));
    if (m) {
      m.hidden = false;
      document.body.style.overflow = 'hidden';   // lock background scroll
    }
  });
});

document.querySelectorAll('.modal').forEach(m => {
  // Click the dark overlay (outside the dialog) to close.
  m.addEventListener('click', e => { if (e.target === m) closeModal(m); });
  m.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(m)));
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
});

/* ─────────────── Welcome animation ───────────────
   The app's first-launch beat: the dot and ring slide away as the heart turns upright,
   it beats twice (bup-bup, bup-bup), turns back as the dot and ring return,
   then the logo flies into its place in the header. Tap or press a key to skip. */
(function () {
  const root = document.documentElement;
  const overlay = document.querySelector('.intro-overlay');
  if (!overlay || !root.classList.contains('intro')) return;
  try { sessionStorage.setItem('caidal-intro', '1'); } catch (e) {}

  const mark = overlay.querySelector('.intro-mark');
  const dot = overlay.querySelector('.intro-dot');
  const ring = overlay.querySelector('.intro-ring');
  const heart = overlay.querySelector('.intro-heart');
  const beat = overlay.querySelector('.intro-beat');
  const target = document.querySelector('.brand-mark');
  const ease = 'cubic-bezier(.42,0,.58,1)';
  const opts = (duration, delay = 0, easing = ease) => ({ duration, delay, easing, fill: 'forwards' });
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    root.classList.remove('intro');
    overlay.remove();
  }
  overlay.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const away = (el, dx) => el.animate(
    [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${dx}px)`, opacity: 0 }], opts(500));
  const back = (el, dx) => el.animate(
    [{ transform: `translateX(${dx}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], opts(500));

  async function play() {
    setTimeout(finish, 6000); // safety net
    await wait(450);
    if (done) return;
    // The dot and ring slide away as the heart turns upright…
    away(dot, -150); away(ring, 150);
    heart.animate([{ transform: 'rotate(-90deg)' }, { transform: 'rotate(0deg)' }], opts(500));
    await wait(600);
    if (done) return;
    // …it beats on its own: two bup-bups, like the app.
    const beats = beat.animate([
      { transform: 'scale(1)',    easing: 'ease-out' },
      { transform: 'scale(1.12)', offset: 0.14 / 0.84, easing: 'ease-in' },
      { transform: 'scale(1)',    offset: 0.30 / 0.84, easing: 'ease-out' },
      { transform: 'scale(1.08)', offset: 0.42 / 0.84, easing: 'ease-in' },
      { transform: 'scale(1)',    offset: 0.62 / 0.84 },
      { transform: 'scale(1)' },
    ], { duration: 840, iterations: 2 });
    await Promise.race([beats.finished, wait(1800)]);
    if (done) return;
    // …then turns sideways as the dot and ring come back: the logo again…
    back(dot, -150); back(ring, 150);
    heart.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-90deg)' }], opts(500));
    await wait(550);
    if (done) return;
    // …and it lands where it lives, top left.
    const from = mark.getBoundingClientRect();
    const to = target ? target.getBoundingClientRect() : null;
    if (to && to.width) {
      const dx = to.left - from.left, dy = to.top - from.top, k = to.width / from.width;
      mark.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }],
        opts(650, 0, 'cubic-bezier(.65,0,.35,1)'));
    }
    overlay.animate([{ backgroundColor: 'rgba(255,255,255,1)' }, { backgroundColor: 'rgba(255,255,255,0)' }],
      opts(450, 200));
    await wait(650);
    finish();
  }

  // Opened in a background tab? Hold the logo until the page is actually seen.
  if (document.hidden) {
    const onShow = () => {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onShow);
      play();
    };
    document.addEventListener('visibilitychange', onShow);
  } else {
    play();
  }
})();
