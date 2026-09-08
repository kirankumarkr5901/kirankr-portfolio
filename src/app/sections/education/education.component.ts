import { Component } from '@angular/core';
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../../shared/data/portfolio-data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
  readonly achievements = ACHIEVEMENTS;
}
