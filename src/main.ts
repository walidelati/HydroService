import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));

  document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  function onScroll() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id') || '';
      }
    });

    links.forEach(link => {
      link.classList.remove('active-nav');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active-nav');
      }
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // attiva subito la sezione corretta all'avvio
});
