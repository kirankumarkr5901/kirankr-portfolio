import { Component } from '@angular/core';
import { HERO_ROLES, PROFILE } from '../../shared/data/portfolio-data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { TypewriterComponent } from '../../shared/typewriter/typewriter.component';
import { getExperienceDuration } from '../../shared/utils/experience.util';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective, TypewriterComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly profile = PROFILE;
  readonly roles = HERO_ROLES;
  readonly experience = getExperienceDuration();
}
