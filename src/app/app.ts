import { Component, AfterViewInit } from '@angular/core';

import { HomeComponent } from './sections/home/home';
import { InfoComponent } from './sections/info/info';
import { ServiziComponent } from './sections/servizi/servizi';
import { ContattiComponent } from './sections/contatti/contatti';
import { GalleriaComponent } from './sections/galleria/galleria';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HomeComponent,
    InfoComponent,
    ServiziComponent,
    ContattiComponent,
    GalleriaComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Evidenzia il link attivo in base alla sezione visibile
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const id = entry.target.getAttribute('id');
          const link = document.querySelector(`.nav-link[href="#${id}"]`);

          if (entry.isIntersecting && link) {
            document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active-nav'));
            link.classList.add('active-nav');
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    // === MENU MOBILE HAMBURGER TOGGLE ===
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuClose = document.getElementById('menu-close');

    if (menuToggle && mobileMenu && menuClose) {
      menuToggle.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
      });

      menuClose.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    }

    // Chiude il menu quando si clicca un link
    (window as any).closeMenu = () => {
      const menu = document.getElementById('mobile-menu');
      if (menu) menu.classList.add('hidden');
    };
  }
}
