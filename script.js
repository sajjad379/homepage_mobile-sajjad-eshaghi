const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const mainNav = document.getElementById('main-nav');

const cartBtn = document.getElementById('cart');
const cartPanel = document.getElementById('cart-panel');
const cartClose = document.getElementById('cart-close');

const cartCountEl = document.getElementById('cart-count');

function openMenu() {
  mainNav.classList.add('active');
  document.body.classList.add('menu-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  mainNav.setAttribute('aria-hidden', 'false');
  menuClose.setAttribute('aria-hidden', 'false');
  menuClose.style.display = 'flex';
}

function closeMenu() {
  mainNav.classList.remove('active');
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  mainNav.setAttribute('aria-hidden', 'true');
  menuClose.setAttribute('aria-hidden', 'true');
  menuClose.style.display = '';
}

if (menuToggle && mainNav && menuClose) {
  menuToggle.addEventListener('click', () => {
  const isActive = mainNav.classList.toggle('active');
  menuToggle.classList.toggle('active', isActive);
  document.body.classList.toggle('menu-open', isActive);
});
menuClose.addEventListener('click', () => {
  mainNav.classList.remove('active');
  menuToggle.classList.remove('active');
  document.body.classList.remove('menu-open');
});


  menuClose.addEventListener('click', closeMenu);

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mainNav.classList.contains('active')) closeMenu();
      if (cartPanel && cartPanel.classList.contains('open')) {
        cartPanel.classList.remove('open');
        document.body.classList.remove('cart-open');
        if (cartPanel) cartPanel.setAttribute('aria-hidden', 'true');
      }
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (mainNav.classList.contains('active')) {
      if (!mainNav.contains(target) && !menuToggle.contains(target) && !menuClose.contains(target)) {
        closeMenu();
      }
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      closeMenu(); 
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const fadeTargets = document.querySelectorAll('.fade-in');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  fadeTargets.forEach(el => observer.observe(el));
} else {
  window.addEventListener('scroll', () => {
    fadeTargets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) el.classList.add('visible');
    });
  });
}

const hero = document.getElementById('hero');
const heroImages = [
  'images/cloth2.jpg',
  'images/cloth5.jpg',
  'images/style2.jpg',
  'images/style3.jpg'
];
let currentHero = 0;
function updateHeroBg(index) {
  if (hero) hero.style.backgroundImage = `url('${heroImages[index]}')`;
}
if (hero && heroImages.length) {
  updateHeroBg(0);
  setInterval(() => {
    currentHero = (currentHero + 1) % heroImages.length;
    hero.classList.add('bg-fade');
    setTimeout(() => {
      updateHeroBg(currentHero);
      hero.classList.remove('bg-fade');
    }, 420);
  }, 5000);
}

if (cartBtn && cartPanel) {
  cartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cartPanel.classList.add('open');
    document.body.classList.add('cart-open');
    cartPanel.setAttribute('aria-hidden', 'false');
  });

  if (cartClose) {
    cartClose.addEventListener('click', () => {
      cartPanel.classList.remove('open');
      document.body.classList.remove('cart-open');
      cartPanel.setAttribute('aria-hidden', 'true');
    });
  }

  document.addEventListener('click', (e) => {
    if (cartPanel.classList.contains('open')) {
      if (!cartPanel.contains(e.target) && !cartBtn.contains(e.target)) {
        cartPanel.classList.remove('open');
        document.body.classList.remove('cart-open');
        cartPanel.setAttribute('aria-hidden', 'true');
      }
    }
  });
}

document.querySelectorAll('.add-to-cart').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const name = btn.dataset.name || 'محصول';
    const price = parseInt(btn.dataset.price || '0',10);

    if (cartCountEl) {
      const current = parseInt(cartCountEl.textContent || '0',10);
      cartCountEl.textContent = String(current + 1);
    }

  });
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.send-btn');
    btn.textContent = 'در حال ارسال...';
    setTimeout(() => {
      btn.textContent = 'ارسال پیام';
      alert('پیام شما دریافت شد — این نسخه نمایشی است.');
      contactForm.reset();
    }, 900);
  });
}
