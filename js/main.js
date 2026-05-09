// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Counter animation
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();
  const update = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(eased * target) + (target === 48 ? '' : '+');
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = target + '+';
  };
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('[data-count]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      observer.unobserve(e.target);
    }
  });
}, { threshold: .5 });
counters.forEach(c => observer.observe(c));

// FAQ arrow toggle
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    const arrow = item.querySelector('.faq-arrow');
    if (arrow) arrow.textContent = item.open ? '−' : '+';
  });
});

// Netlify form with success state
const form = document.getElementById('leadForm');
const successEl = document.getElementById('formSuccess');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  try {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString(),
    });
    form.style.display = 'none';
    if (successEl) successEl.style.display = 'block';
  } catch (err) {
    // fallback: let native submit handle it
    form.submit();
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
