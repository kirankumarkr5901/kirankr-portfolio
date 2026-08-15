import { Component, computed, inject } from '@angular/core';
import { PROFILE } from '../../shared/data/portfolio-data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { ThemeService } from '../../core/services/theme.service';

/**
 * GitHub and LeetCode don't expose public, CORS-friendly APIs a static site can call
 * directly, so these calendars are rendered by free third-party image services that
 * read each platform's public profile data server-side and return an SVG/PNG. Common,
 * widely-used approach for exactly this (the same trick powers most GitHub README
 * activity graphs).
 */
@Component({
  selector: 'app-contributions',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './contributions.component.html',
  styleUrl: './contributions.component.scss',
})
export class ContributionsComponent {
  private readonly themeService = inject(ThemeService);

  readonly profile = PROFILE;
  readonly leetcodeProfileUrl = `https://leetcode.com/u/${PROFILE.leetcodeUsername}/`;
  readonly githubChartUrl = `https://ghchart.rshah.org/7c5cff/${PROFILE.githubUsername}`;

  readonly leetcodeChartUrl = computed(
    () =>
      `https://leetcard.jacoblin.cool/${PROFILE.leetcodeUsername}?theme=${this.themeService.theme()}&ext=heatmap`,
  );
}
