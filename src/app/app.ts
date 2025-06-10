import { Component, AfterViewInit } from '@angular/core';

import { HomeComponent } from './sections/home/home';
import { InfoComponent } from './sections/info/info';
import { ServiziComponent } from './sections/servizi/servizi';
import { ContattiComponent } from './sections/contatti/contatti';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HomeComponent,
    InfoComponent,
    ServiziComponent,
    ContattiComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements AfterViewInit {

  ngAfterViewInit(): void {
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
  }
}
