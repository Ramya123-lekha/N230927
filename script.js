// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.textContent = '☰';
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Enquire buttons - fill the form
const messageBox = document.getElementById('message');
document.querySelectorAll('.add-button').forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.dataset.product;
    if (messageBox) {
      messageBox.value = `I would like to enquire about: ${product}`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('name').focus();
    }
  });
});

// Contact form
const form = document.getElementById('enquiryForm');
const formMessage = document.getElementById('formMessage');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    formMessage.textContent = `Thank you, ${name}! Your enquiry has been received. We will contact you soon.`;
    form.reset();
  });
}