const slider = document.getElementById('slider');
const slides = [...slider.querySelectorAll('.slide')];
const dots = [...document.querySelectorAll('.dot')];
const nextBtn = document.querySelector('[data-next]');
const skipBtn = document.querySelector('[data-skip]');
const signup = document.getElementById('signup');
const yearSpan = document.getElementById('yr');

yearSpan.textContent = new Date().getFullYear();

let index = 0;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function go(i) {
  index = clamp(i, 0, slides.length - 1);
  slider.scrollTo({ left: slider.clientWidth * index, behavior: 'smooth' });
  dots.forEach((d, k) => d.classList.toggle('active', k === index));
  nextBtn.textContent = index === slides.length - 1 ? "Let's get started!" : 'Next';
}

nextBtn.addEventListener('click', () => {
  if (index === slides.length - 1) {
    signup.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    go(index + 1);
  }
});

skipBtn.addEventListener('click', () => {
  signup.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));

// Touch swipe support
let startX = 0;
slider.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
slider.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  const thresh = 40; // swipe threshold
  if (dx < -thresh) go(index + 1);
  if (dx > thresh) go(index - 1);
});

// Update active dot when user scrolls (e.g., via trackpad)
let ticking = false;
slider.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const i = Math.round(slider.scrollLeft / slider.clientWidth);
      if (i !== index) go(i);
      ticking = false;
    });
    ticking = true;
  }
});

// dummy handlers for auth buttons
document.querySelectorAll('.auth-btn').forEach(btn =>
  btn.addEventListener('click', e => {
    e.preventDefault();
    alert('This is a demo. Hook this button to your auth flow.');
  })
);

// initialize
go(0);
