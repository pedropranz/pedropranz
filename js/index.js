/* ─ Fullscreen mobile nav ─────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navOverlay = document.getElementById('nav-overlay');
const nav        = document.getElementById('nav');
const BREAKPOINT = 768;

function isMenuOpen() {
  return navOverlay.classList.contains('open');
}

function openMenu() {
  navOverlay.classList.add('open');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  hamburger.setAttribute('aria-label', 'Close menu');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navOverlay.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open menu');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  isMenuOpen() ? closeMenu() : openMenu();
});

// Close on any overlay link click
navOverlay.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && isMenuOpen()) closeMenu();
});

// Auto-close if viewport expands past the mobile breakpoint
const mq = window.matchMedia(`(min-width: ${BREAKPOINT + 1}px)`);
function onBreakpointChange(e) {
  if (e.matches && isMenuOpen()) closeMenu();
}
if (mq.addEventListener) mq.addEventListener('change', onBreakpointChange);
else mq.addListener(onBreakpointChange);

/* ─ Smart nav (hide on scroll-down) ──────────────────────── */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const curr = window.scrollY;
  if (!isMenuOpen()) {
    if (curr > lastScroll && curr > 80) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
  }
  const pct = (curr / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.querySelector('.scroll-bar').style.width = pct + '%';
  lastScroll = curr;
}, { passive: true });

/* ─ Scroll reveal ─────────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ─ Password modal ────────────────────────────────────────── */
const PASSWORD     = 'hirepedro';
const projectLinks = ['work-1.html', 'work-2.html', 'work-3.html'];
let currentCard    = null;

function openModal(index) {
  currentCard = index;
  const modal = document.getElementById('pwd-modal');
  modal.removeAttribute('hidden');
  const input = document.getElementById('pwd-input');
  input.value = '';
  document.getElementById('pwd-error').setAttribute('hidden', '');
  input.classList.remove('shake');
  setTimeout(() => input.focus(), 60);
}

function closeModal() {
  document.getElementById('pwd-modal').setAttribute('hidden', '');
}

function checkPassword() {
  const val = document.getElementById('pwd-input').value.toLowerCase().replace(/\s+/g, '');
  if (val === PASSWORD) {
    sessionStorage.setItem('portfolio_unlocked', 'true');
    closeModal();
    window.location.href = projectLinks[currentCard];
  } else {
    document.getElementById('pwd-error').removeAttribute('hidden');
    const input = document.getElementById('pwd-input');
    input.classList.remove('shake');
    void input.offsetWidth;
    input.classList.add('shake');
  }
}

document.getElementById('pwd-input').addEventListener('keydown', e => {
  if (e.key === 'Enter')  checkPassword();
  if (e.key === 'Escape') closeModal();
});
