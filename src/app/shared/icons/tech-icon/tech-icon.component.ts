import { Component, computed, input } from '@angular/core';
import { TECH_ICONS } from '../tech-icon.data';

/**
 * Renders a brand SVG glyph for a known tech (via `iconKey`), or a small text-badge
 * fallback (first letters of `name`) when no icon mapping exists — e.g. AWS, Azure
 * DevOps, Karma, which simple-icons excludes for trademark reasons.
 */
@Component({
  selector: 'app-tech-icon',
  standalone: true,
  template: `
    @if (path(); as d) {
      <svg viewBox="0 0 24 24" class="tech-icon__svg" aria-hidden="true">
        <path [attr.d]="d" />
      </svg>
    } @else {
      <span class="tech-icon__fallback" aria-hidden="true">{{ initials() }}</span>
    }
  `,
  styleUrl: './tech-icon.component.scss',
})
export class TechIconComponent {
  readonly name = input.required<string>();
  readonly iconKey = input<string | undefined>();

  protected readonly path = computed(() => {
    const key = this.iconKey();
    return key ? TECH_ICONS[key]?.path : undefined;
  });

  protected readonly initials = computed(() =>
    this.name()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase(),
  );
}
