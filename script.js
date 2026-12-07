// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Copy email button
const copyBtn = document.getElementById('copyBtn');
const copyStatus = document.getElementById('copyStatus');
copyBtn.addEventListener('click', async () => {
  const email = 'kyndallkelly5@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = 'Email copied.';
  } catch (e) {
    copyStatus.textContent = 'Copy failed. My email is ' + email;
  }
});

// Show initials if the portrait photo is missing
const img = document.getElementById('portraitImg');
const fallback = document.getElementById('portraitFallback');
function showFallback() { img.hidden = true; fallback.hidden = false; }
img.addEventListener('error', showFallback);
if (img.complete && img.naturalWidth === 0) showFallback();

// Highlight the current section in the nav
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => s && observer.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
