import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ContributionsComponent } from './sections/contributions/contributions.component';
import { EducationComponent } from './sections/education/education.component';
import { ContactComponent } from './sections/contact/contact.component';
import { ScrollSpyService } from './core/services/scroll-spy.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContributionsComponent,
    EducationComponent,
    ContactComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly scrollSpy = inject(ScrollSpyService);

  ngAfterViewInit(): void {
    const sections = Array.from(
      this.elementRef.nativeElement.querySelectorAll<HTMLElement>('section[id]'),
    );
    this.scrollSpy.observe(sections);
  }

  ngOnDestroy(): void {
    this.scrollSpy.destroy();
  }
}
