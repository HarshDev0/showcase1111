/* ════════════════════════════════════════════════
   DFYN STUDIO · MAIN JAVASCRIPT
   ════════════════════════════════════════════════ */

'use strict';

// ── CURSOR ──────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
let mx = -100, my = -100, tx = -100, ty = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

// Smooth trail
function animateTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.left = tx + 'px';
  trail.style.top  = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('.logo-card, .filter-btn, .nav-link, .colour-swatch').forEach(el => {
  el.addEventListener('mouseenter', () => trail.classList.add('hovered'));
  el.addEventListener('mouseleave', () => trail.classList.remove('hovered'));
});

// ── INJECT EXTRA LOGOS ───────────────────────────
(function injectExtras() {
  const grids = {
    primary:   document.getElementById('primary'),
    secondary: document.getElementById('secondary'),
    marks:     document.getElementById('marks'),
    system:    document.getElementById('system'),
  };

  extraLogos.forEach(logo => {
    const isWide  = logo.id.startsWith('W');
    const isComp  = logo.id.startsWith('S') || logo.id.startsWith('M');
    const typeClass = logo.type === 'Primary'   ? 'primary-tag'
                    : logo.type === 'Secondary' ? 'secondary-tag'
                    : 'mark-tag';
    const stageClass = logo.bg === 'dark'     ? 'dark-stage'
                     : logo.bg === 'light'    ? 'light-stage'
                     : logo.bg === 'accent'   ? 'accent-stage'
                     : 'gradient-stage';

    const card = document.createElement('div');
    card.className = 'logo-card';
    card.dataset.id = logo.id;
    card.dataset.bg = logo.bg;
    card.innerHTML = `
      <div class="card-inner">
        <div class="logo-stage ${stageClass}${isComp ? ' compact-stage' : ''}${isWide ? ' wide-stage' : ''}">
          ${logo.svg}
        </div>
        <div class="card-meta">
          <span class="card-id">${logo.id}</span>
          <span class="card-name">${logo.name}</span>
          <span class="card-type ${typeClass}">${logo.type}</span>
        </div>
      </div>`;

    // hover cursor
    card.addEventListener('mouseenter', () => trail.classList.add('hovered'));
    card.addEventListener('mouseleave', () => trail.classList.remove('hovered'));

    // determine target grid
    let target;
    if (logo.id.startsWith('P')) target = grids.primary;
    else if (logo.id.startsWith('S')) target = grids.secondary;
    else if (logo.id.startsWith('M')) target = grids.marks;
    else target = grids.system;

    // wide card wrapper
    if (isWide) card.classList.add('wide-card');

    target.appendChild(card);
  });
})();

// ── FILTER ───────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const countEl    = document.getElementById('count');

function getCards() { return document.querySelectorAll('.logo-card'); }

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const cards  = getCards();
    let visible  = 0;
    cards.forEach(card => {
      const id = card.dataset.id || '';
      const show = filter === 'all' || id.startsWith(filter);
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    countEl.textContent = visible;
    countEl.style.animation = 'none';
    requestAnimationFrame(() => {
      countEl.style.animation = 'countPop 0.3s var(--ease-out)';
    });
  });
});

// Total count on load
window.addEventListener('load', () => {
  countEl.textContent = getCards().length;
});

// ── INTERSECTION OBSERVER (stagger reveal) ────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.logo-card').forEach(card => {
  card.style.animationPlayState = 'paused';
  io.observe(card);
});

// Re-observe newly injected cards
const gridObserver = new MutationObserver(mutations => {
  mutations.forEach(m => {
    m.addedNodes.forEach(node => {
      if (node.classList && node.classList.contains('logo-card')) {
        node.style.animationPlayState = 'paused';
        io.observe(node);
      }
    });
  });
});
document.querySelectorAll('.logo-grid').forEach(g => {
  gridObserver.observe(g, { childList: true });
});

// ── NAV ACTIVE LINK ───────────────────────────────
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.opacity = link.getAttribute('href') === `#${entry.target.id}` ? '1' : '0.55';
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── PARALLAX HERO TEXT ────────────────────────────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.setProperty('--scroll', scrollY + 'px');
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
      heroContent.style.opacity = Math.max(0, 1 - scrollY / 500);
    }
  }
}, { passive: true });

// ── CARD TILT ─────────────────────────────────────
document.addEventListener('mousemove', e => {
  const cards = document.querySelectorAll('.logo-card:not(.hidden)');
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / rect.width;
    const dy   = (e.clientY - cy) / rect.height;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.8) {
      card.style.setProperty('--rx', `${dy * -6}deg`);
      card.style.setProperty('--ry', `${dx *  6}deg`);
    } else {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    }
  });
});

// Apply tilt via CSS vars
const tiltStyle = document.createElement('style');
tiltStyle.textContent = `
  .logo-card {
    transform-style: preserve-3d;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1),
                box-shadow 0.4s cubic-bezier(0.16,1,0.3,1),
                border-color 0.3s;
  }
  .logo-card:hover {
    transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-6px) scale(1.01);
  }
  @keyframes countPop {
    0%   { transform: scale(1.4); color: #C8FF00; }
    100% { transform: scale(1);   color: #C8FF00; }
  }
`;
document.head.appendChild(tiltStyle);

// ── CLICK RIPPLE ──────────────────────────────────
document.querySelectorAll('.logo-card').forEach(card => {
  card.addEventListener('click', e => {
    const ripple = document.createElement('span');
    const rect   = card.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;
      width:0;height:0;border-radius:50%;background:rgba(200,255,0,0.25);
      transform:translate(-50%,-50%);animation:ripple 0.6s ease-out forwards;pointer-events:none;
    `;
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to { width: 300px; height: 300px; opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

console.log('%c DFYN STUDIO ', 'background:#C8FF00;color:#0D0D0D;font-family:monospace;font-size:16px;font-weight:bold;padding:4px 8px;border-radius:4px;');
console.log('%c Brand Identity Showcase · 30+ Logo Concepts ', 'color:#C8FF00;font-family:monospace;font-size:11px;');
