// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Toggle project details on button click
document.querySelectorAll('.toggle-details').forEach(button => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    if (details.hasAttribute('hidden')) {
      details.removeAttribute('hidden');
      button.textContent = 'Hide Details';
    } else {
      details.setAttribute('hidden', '');
      button.textContent = 'Show Details';
    }
  });
});
