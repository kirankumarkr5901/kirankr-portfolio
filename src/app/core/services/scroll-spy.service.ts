import { Injectable, signal } from '@angular/core';

/**
 * Tracks which page section is currently in view so the navbar can highlight the
 * matching link. Uses an IntersectionObserver watching a thin horizontal band near the
 * vertical center of the viewport — whichever section crosses that band is "active".
 */
@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly _activeId = signal<string | null>(null);
  readonly activeId = this._activeId.asReadonly();

  private observer?: IntersectionObserver;

  observe(sections: Element[]): void {
    this.observer?.disconnect();

    this.observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          this._activeId.set(mostVisible.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => this.observer!.observe(section));
  }

  destroy(): void {
    this.observer?.disconnect();
  }
}
