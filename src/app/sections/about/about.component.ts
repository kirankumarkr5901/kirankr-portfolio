import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import {
  ABOUT_TAGLINES,
  FUN_FACTS,
  FUN_QUOTE,
  getAboutSummary,
} from '../../shared/data/portfolio-data';
import { getExperienceDuration } from '../../shared/utils/experience.util';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

const TAGLINE_INTERVAL_MS = 4200;
const TAGLINE_FADE_MS = 350;

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit, OnDestroy {
  readonly summary = getAboutSummary(getExperienceDuration());
  readonly funFacts = FUN_FACTS;
  readonly funQuote = FUN_QUOTE;
  readonly taglines = ABOUT_TAGLINES;

  readonly taglineIndex = signal(0);
  readonly taglineVisible = signal(true);

  private intervalId?: ReturnType<typeof setInterval>;
  private fadeTimeoutId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.taglineVisible.set(false);
      this.fadeTimeoutId = setTimeout(() => {
        this.taglineIndex.update((i) => (i + 1) % this.taglines.length);
        this.taglineVisible.set(true);
      }, TAGLINE_FADE_MS);
    }, TAGLINE_INTERVAL_MS);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
    clearTimeout(this.fadeTimeoutId);
  }
}
