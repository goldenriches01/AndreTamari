/* @file js/main.js — init halaman, animasi, loader, particles */
// ============================================
// SET CURRENT YEAR
// ============================================
document.getElementById('currentYear').innerText = new Date().getFullYear();

// ============================================
// HAMBURGER MENU
// ============================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

hamburgerBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const icon = hamburgerBtn.querySelector('i');
  if (navMenu.classList.contains('open')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const icon = hamburgerBtn.querySelector('i');
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  });
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ============================================
// SCROLL ANIMATION
// ============================================
const animateElements = document.querySelectorAll('[data-animate]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

animateElements.forEach(el => {
  observer.observe(el);
});

// ============================================
// LOADING SCREEN (FAKE PROGRESS — 2 DETIK)
// ============================================
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
const totalDuration = 2000;
const intervalTime = 50;
const totalSteps = totalDuration / intervalTime;
let currentStep = 0;

const progressInterval = setInterval(() => {
  currentStep++;
  let percent = Math.floor((currentStep / totalSteps) * 100);
  if (percent > 100) percent = 100;

  progressFill.style.width = percent + '%';
  progressPercent.textContent = percent + '%';

  if (percent >= 100) {
    clearInterval(progressInterval);
    setTimeout(() => {
      const intro = document.getElementById('introOverlay');
      const mainContent = document.getElementById('mainContent');
      
      intro.classList.add('fade-out');
      mainContent.classList.add('visible');
      document.body.classList.remove('intro-active');
      
      setTimeout(() => {
        intro.style.display = 'none';
      }, 800);
    }, 300);
  }
}, intervalTime);

// ============================================
// BACKGROUND PARTICLES — SOFT AMBIENT FLOW
// (Dinaikin ~20% dari versi sebelumnya)
// ============================================
(function initParticles() {
  const canvas = document.getElementById('bgParticles');
  if (!canvas) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;

  const isMobile = window.innerWidth <= 768;
  const PARTICLE_COUNT = isMobile ? 45 : 90;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resize();
      createParticles();
    }, 200);
  });

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2.4 + 0.8,
        baseOpacity: Math.random() * 0.45 + 0.35,
        opacity: 0,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02
      });
    }
  }
  createParticles();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += p.pulseSpeed;

      // goyangan kecil supaya gerak lebih hidup
      p.vx += (Math.random() - 0.5) * 0.012;
      p.vy += (Math.random() - 0.5) * 0.012;
      p.vx = Math.max(-0.7, Math.min(0.7, p.vx));
      p.vy = Math.max(-0.7, Math.min(0.7, p.vy));

      if (p.x < -5) p.x = canvas.width + 5;
      if (p.x > canvas.width + 5) p.x = -5;
      if (p.y < -5) p.y = canvas.height + 5;
      if (p.y > canvas.height + 5) p.y = -5;

      const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
      p.opacity = p.baseOpacity * twinkle;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(185, 210, 255, ${p.opacity})`;
      ctx.shadowBlur = 16;
      ctx.shadowColor = 'rgba(140, 175, 255, 0.95)';
      ctx.fill();
    });

    ctx.shadowBlur = 0;
    animationId = requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    } else {
      if (!animationId) animate();
    }
  });
})();
