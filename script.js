// ====== Mobile menu toggle ======
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // Close menu on link click (mobile)
  navLinks.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// ====== Theme toggle with localStorage ======
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const THEME_KEY = 'preferred-theme';

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
}

// Initialize theme from storage or OS preference
(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch {}
  if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = (root.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
    setTheme(next);
  });
}

// ====== Contact form validation (JS interactivity) ======
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formMsg = document.getElementById('formMessage');

    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formMsg.textContent = '';

    if (!name.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      messageError.textContent = 'Please enter a message (min 10 characters).';
      valid = false;
    }

    if (valid) {
      formMsg.textContent = 'Thanks! Your message was validated locally.';
      form.reset();
    }
  });
}

// ====== Back-to-top button ======
const toTop = document.getElementById('toTop');
const showAfter = 300;
window.addEventListener('scroll', () => {
  if (window.scrollY > showAfter) toTop.classList.add('show');
  else toTop.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ====== Current year in footer ======
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
