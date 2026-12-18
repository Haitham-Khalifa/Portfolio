// Highlight the nav link of the section currently in view.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let activeId = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) activeId = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
  });
}, { passive: true });
