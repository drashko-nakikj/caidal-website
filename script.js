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
  prep: '',         // 1 · Get ready
  check: '',        // 2 · Check what caidal made
  record: '',       // 3 · Capture the visit
  takeaways: '',    // 4 · What did the visit mean?
  mismatch: '',     // 5 · Spot a mismatch, ask the doctor
  hardMessage: '',  // 7 · The hard message
  tell: '',         // 8 · Feed caidal
  navigate: '',     // 15 · Find your way
  todo: '',         // 16 · One thing at a time
  visitTodos: '',   // 17 · Ready for the visit
};

document.querySelectorAll('a.watch[data-video]').forEach(a => {
  const url = VIDEOS[a.dataset.video];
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
