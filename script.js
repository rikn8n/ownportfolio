const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const statNumbers = document.querySelectorAll('.hero-stat-number');
const statColors = ['#8dff5a', '#3de0ff', '#ff4fd8', '#6a7dff', '#ff3b3b', '#ff9a3d'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (statNumbers.length > 0) {
  let statIndex = 0;

  const applyStatColor = () => {
    const color = statColors[statIndex];
    statNumbers.forEach((number) => {
      number.style.color = color;
    });
  };

  applyStatColor();

  if (!prefersReducedMotion) {
    setInterval(() => {
      statIndex = (statIndex + 1) % statColors.length;
      applyStatColor();
    }, 2400);
  }
}

const hero = document.querySelector('.hero');
if (hero && !prefersReducedMotion) {
  let frame = null;

  const clamp = (value, max) => Math.max(-max, Math.min(max, value));

  const setHeroVars = (x, y) => {
    hero.style.setProperty('--hero-mx', x);
    hero.style.setProperty('--hero-my', y);
  };

  const resetHeroVars = () => setHeroVars(0, 0);

  const handleHeroPointerMove = (event) => {
    if (window.innerWidth <= 768) return;
    if (frame) cancelAnimationFrame(frame);

    frame = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      setHeroVars(clamp(x, 1), clamp(y, 1));
    });
  };

  hero.addEventListener('pointermove', handleHeroPointerMove);
  hero.addEventListener('pointerleave', resetHeroVars);
  hero.addEventListener('pointercancel', resetHeroVars);
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) resetHeroVars();
  });
}

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

if (navToggle && navLinks && navCta) {
  const closeMenu = () => {
    navLinks.classList.remove('mobile-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('mobile-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      !navLinks.contains(event.target) &&
      !navToggle.contains(event.target) &&
      navLinks.classList.contains('mobile-open')
    ) {
      closeMenu();
    }
  });
}

const navWrap = document.querySelector('.nav-wrap');
if (navWrap && !prefersReducedMotion) {
  let lastScrollY = window.scrollY;

  const handleNavbarScroll = () => {
    const currentY = window.scrollY;

    if (currentY < 80) {
      navWrap.classList.remove('nav-hidden');
      navWrap.classList.add('nav-visible');
    } else if (currentY > lastScrollY && currentY > 150) {
      navWrap.classList.add('nav-hidden');
      navWrap.classList.remove('nav-visible');
    } else if (currentY < lastScrollY) {
      navWrap.classList.remove('nav-hidden');
      navWrap.classList.add('nav-visible');
    }

    lastScrollY = currentY;
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();
}
