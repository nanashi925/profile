/* ============================================
   STRENGTH — 名那詩の記録
   Scroll Animations & Dynamic Effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll-triggered animations ---
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);

        setTimeout(() => {
          el.classList.add('animated');
        }, delay);

        observer.unobserve(el);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });

  // --- Red bars ---
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.red-bar').forEach(bar => {
    barObserver.observe(bar);
  });

  // --- Floating particles ---
  createParticles();

  // --- Parallax on hero ---
  const hero = document.querySelector('.hero');
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroHeight = hero ? hero.offsetHeight : 0;

    if (scrolled < heroHeight && hero) {
      const ratio = scrolled / heroHeight;
      heroTitle.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 - ratio * 0.1})`;
      heroTitle.style.opacity = 1 - ratio * 1.5;
      heroSubtitle.style.transform = `translateY(${scrolled * 0.15}px)`;
      heroSubtitle.style.opacity = 1 - ratio * 1.8;
    }
  }, { passive: true });

  // --- Nav dots (side navigation) ---
  createSideNav();

  // --- Typing effect on hero quote ---
  const heroQuote = document.querySelector('.hero-quote');
  if (heroQuote) {
    const originalHTML = heroQuote.innerHTML;
    heroQuote.innerHTML = '';
    heroQuote.style.opacity = '1';

    setTimeout(() => {
      typeWriter(heroQuote, originalHTML, 0, 30);
    }, 1200);
  }
});

/* --- Particle System --- */
function createParticles() {
  const container = document.createElement('div');
  container.className = 'particles';
  document.body.prepend(container);

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const isGold = Math.random() > 0.3;

    Object.assign(particle.style, {
      position: 'absolute',
      width: size + 'px',
      height: size + 'px',
      borderRadius: '50%',
      background: isGold
        ? `rgba(201, 168, 76, ${Math.random() * 0.3 + 0.1})`
        : `rgba(139, 58, 58, ${Math.random() * 0.2 + 0.05})`,
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      pointerEvents: 'none',
      animation: `particleFloat ${Math.random() * 15 + 10}s ease-in-out infinite`,
      animationDelay: `-${Math.random() * 10}s`
    });

    container.appendChild(particle);
  }

  // Add keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0%, 100% {
        transform: translate(0, 0) scale(1);
        opacity: 0.3;
      }
      25% {
        transform: translate(${randomRange(-50, 50)}px, ${randomRange(-80, -20)}px) scale(1.2);
        opacity: 0.6;
      }
      50% {
        transform: translate(${randomRange(-30, 30)}px, ${randomRange(-40, 40)}px) scale(0.8);
        opacity: 0.2;
      }
      75% {
        transform: translate(${randomRange(-60, 60)}px, ${randomRange(20, 80)}px) scale(1.1);
        opacity: 0.5;
      }
    }
  `;
  document.head.appendChild(style);
}

function randomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* --- Side Navigation Dots --- */
function createSideNav() {
  const sections = document.querySelectorAll('.section');
  const nav = document.createElement('nav');
  nav.className = 'side-nav';
  nav.setAttribute('aria-label', 'Section navigation');

  const style = document.createElement('style');
  style.textContent = `
    .side-nav {
      position: fixed;
      right: 1.5rem;
      top: 50%;
      transform: translateY(-50%);
      z-index: 100;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .side-nav-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgba(201, 168, 76, 0.2);
      border: 1px solid rgba(201, 168, 76, 0.3);
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
    }
    .side-nav-dot:hover {
      background: rgba(201, 168, 76, 0.5);
      transform: scale(1.4);
    }
    .side-nav-dot.active {
      background: #c9a84c;
      box-shadow: 0 0 10px rgba(201, 168, 76, 0.4);
      transform: scale(1.3);
    }
    .side-nav-dot .dot-label {
      position: absolute;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      white-space: nowrap;
      font-family: 'Oswald', sans-serif;
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      color: rgba(201, 168, 76, 0.6);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      text-transform: uppercase;
    }
    .side-nav-dot:hover .dot-label {
      opacity: 1;
    }
    @media (max-width: 768px) {
      .side-nav { display: none; }
    }
  `;
  document.head.appendChild(style);

  const labels = [
    'Top', 'Identity', 'Handicap', 'Record', 'Turning Point',
    'Battle Plan', 'Career 01', 'Career 02', 'Ability',
    'Evaluation', 'Now', 'Essence'
  ];

  sections.forEach((section, i) => {
    const dot = document.createElement('button');
    dot.className = 'side-nav-dot';
    dot.setAttribute('aria-label', labels[i] || `Section ${i + 1}`);

    const label = document.createElement('span');
    label.className = 'dot-label';
    label.textContent = labels[i] || `Section ${i + 1}`;
    dot.appendChild(label);

    dot.addEventListener('click', () => {
      section.scrollIntoView({ behavior: 'smooth' });
    });

    nav.appendChild(dot);
  });

  document.body.appendChild(nav);

  // Update active dot on scroll
  const updateActive = () => {
    let current = 0;
    sections.forEach((section, i) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4) {
        current = i;
      }
    });

    nav.querySelectorAll('.side-nav-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* --- Typing Effect --- */
function typeWriter(element, html, index, speed) {
  if (index < html.length) {
    // Handle HTML tags
    if (html[index] === '<') {
      const closeIndex = html.indexOf('>', index);
      if (closeIndex !== -1) {
        element.innerHTML += html.substring(index, closeIndex + 1);
        setTimeout(() => typeWriter(element, html, closeIndex + 1, speed), 0);
        return;
      }
    }

    element.innerHTML += html[index];
    setTimeout(() => typeWriter(element, html, index + 1, speed), speed);
  }
}
