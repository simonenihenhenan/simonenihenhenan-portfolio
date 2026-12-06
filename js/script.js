
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', opened);
  menuToggle.innerHTML = opened ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Light / dark mode. The preference is remembered in this browser.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('joy-portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light-mode');
function updateThemeIcon() {
  themeToggle.innerHTML = document.body.classList.contains('light-mode')
    ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
  localStorage.setItem('joy-portfolio-theme', theme);
  updateThemeIcon();
});

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Highlight the navigation item for the current section.
const sections = document.querySelectorAll('main section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));

// Reusable image preview for certificate and portfolio cards.
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
function openImage(src) {
  modalImage.src = src;
  imageModal.classList.add('show');
  imageModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeImage() {
  imageModal.classList.remove('show');
  imageModal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
  document.body.style.overflow = '';
}
document.querySelectorAll('.image-open').forEach(item => {
  item.addEventListener('click', () => openImage(item.dataset.image));
});
document.getElementById('modalClose').addEventListener('click', closeImage);
imageModal.addEventListener('click', event => { if (event.target === imageModal) closeImage(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeImage(); });

// Contact form: creates an email draft in the visitor's email application.
const CONTACT_EMAIL = 'hello@example.com'; // CHANGE THIS to your real email.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

// Current year in footer.
document.getElementById('year').textContent = new Date().getFullYear();
