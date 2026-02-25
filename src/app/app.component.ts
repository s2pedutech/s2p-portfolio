import { Component } from '@angular/core';
import { ProjectsSliderComponent } from './components/projects-slider/projects-slider.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectsSliderComponent],
  template: `<app-projects-slider></app-projects-slider>`,
  styles: [':host { display: block; }']
})
export class AppComponent {}
