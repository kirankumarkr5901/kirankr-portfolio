import { Component, HostListener, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { PROFILE } from '../../shared/data/portfolio-data';
import { AvatarComponent } from '../../shared/avatar/avatar.component';

interface NavLink {
  id: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly themeService = inject(ThemeService);
  private readonly scrollSpy = inject(ScrollSpyService);

  readonly links = NAV_LINKS;
  readonly name = PROFILE.name;
  readonly theme = this.themeService.theme;
  readonly activeId = this.scrollSpy.activeId;
  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 12);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
