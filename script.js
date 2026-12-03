const CONTACT_EMAIL = "YOUR_EMAIL_HERE"; // Replace with Noah's email address before publishing.

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    navigation.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  if (CONTACT_EMAIL === 'YOUR_EMAIL_HERE') {
    document.querySelector('#form-hint').textContent = 'Before publishing, add Noah’s email address in script.js to enable this form.';
    return;
  }

  const data = new FormData(form);
  const subject = `Tutoring inquiry from ${data.get('name')}`;
  const body = `Name: ${data.get('name')}\nReply email: ${data.get('email')}\n\nWhat they would like help with:\n${data.get('message')}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
