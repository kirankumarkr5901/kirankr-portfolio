import { Component } from '@angular/core';
import { SKILL_CATEGORIES, CORE_CONCEPTS } from '../../shared/data/portfolio-data';
import { TechIconComponent } from '../../shared/icons/tech-icon/tech-icon.component';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [TechIconComponent, ScrollRevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
  readonly coreConcepts = CORE_CONCEPTS;
}
