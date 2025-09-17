// Reservation form confirmation
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your reservation! We look forward to serving you at Food Hub.');
      form.reset();
    });
  }

  // Smooth scroll for nav links & highlight active section
  const navLinks = document.querySelectorAll('nav a');
  const sections = Array.from(navLinks).map(link => document.querySelector(link.getAttribute('href')));
  function setActiveLink() {
    let index = sections.findIndex(section => {
      if (!section) return false;
      const rect = section.getBoundingClientRect();
      return rect.top <= 80 && rect.bottom > 80;
    });
    navLinks.forEach((link, i) => {
      if (i === index) link.classList.add('active');
      else link.classList.remove('active');
    });
  }
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
