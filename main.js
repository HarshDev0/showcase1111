/* ════════════════════════════════════════
   DFYN STUDIO — MAIN JS (minimal)
   ════════════════════════════════════════ */

'use strict';

// ── FILTER ──────────────────────────────
const filterBtns = document.querySelectorAll('.btn[data-filter]');
const countEl    = document.getElementById('count');

function getAllCards() {
  return document.querySelectorAll('.card[data-filter]');
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const f = btn.dataset.filter;
    let visible = 0;

    getAllCards().forEach(card => {
      const show = f === 'all' || card.dataset.filter === f;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    countEl.textContent = visible;
  });
});

// Initial count
window.addEventListener('DOMContentLoaded', () => {
  countEl.textContent = getAllCards().length;
});

// ── SCROLL REVEAL ────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(16px)';
  card.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s, background 0.2s`;
  observer.observe(card);
});

// ── NAV ACTIVE ───────────────────────────
const sections = document.querySelectorAll('.section-label[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const secObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => {
        l.style.opacity = l.getAttribute('href') === `#${e.target.id}` ? '1' : '0.45';
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(s => secObserver.observe(s));
