const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;
let menuOpen = false;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .about-card, .project-card, .cert-card, .skill-tags span').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '14px';
    cursor.style.height = '14px';
    cursorFollower.style.width = '50px';
    cursorFollower.style.height = '50px';
    cursorFollower.style.borderColor = 'rgba(232, 255, 71, 0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '8px';
    cursor.style.height = '8px';
    cursorFollower.style.width = '32px';
    cursorFollower.style.height = '32px';
    cursorFollower.style.borderColor = 'rgba(232, 255, 71, 0.4)';
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileMenu.classList.add('open');
    navToggle.children[0].style.transform = 'rotate(45deg) translateY(7px)';
    navToggle.children[1].style.opacity = '0';
    navToggle.children[2].style.transform = 'rotate(-45deg) translateY(-7px)';
  } else {
    mobileMenu.classList.remove('open');
    navToggle.children[0].style.transform = '';
    navToggle.children[1].style.opacity = '';
    navToggle.children[2].style.transform = '';
  }
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    navToggle.children[0].style.transform = '';
    navToggle.children[1].style.opacity = '';
    navToggle.children[2].style.transform = '';
  });
});

function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statNums.forEach((num) => {
        const target = parseInt(num.getAttribute('data-target'));
        animateCounter(num, target, 1500);
      });
    }
  });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.getAttribute('data-index')) * 150;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
    }
  });
}, { threshold: 0.1 });

timelineItems.forEach((item) => timelineObserver.observe(item));

const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 120);
    }
  });
}, { threshold: 0.1 });

projectCards.forEach((card) => projectObserver.observe(card));

const barFills = document.querySelectorAll('.bar-fill');
let barsAnimated = false;

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !barsAnimated) {
      barsAnimated = true;
      barFills.forEach((bar, idx) => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, idx * 150);
      });
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) barObserver.observe(skillsSection);

const revealEls = document.querySelectorAll('.about-card, .cert-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  revealObserver.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroBgText) {
    heroBgText.style.transform = `translateY(calc(-50% + ${scrollY * 0.3}px))`;
  }
});
