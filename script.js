// Highlight the nav link of the section currently in view.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let activeId = '';
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

  if (atBottom && sections.length) {
    activeId = sections[sections.length - 1].id;
  } else {
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) activeId = section.id;
    });
  }

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
