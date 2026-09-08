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

  /**
   * Monogram for tech without a brand glyph. Separators like the "/" in
   * "OpenAPI / Swagger" are dropped, short names ("AWS", "SQL") are kept whole, and
   * everything else contributes its first letters — so no two chips collide.
   */
  protected readonly initials = computed(() => {
    const words = this.name()
      .split(/[^A-Za-z0-9+]+/)
      .filter((word) => /^[A-Za-z]/.test(word));

    if (words.length === 0) {
      return this.name().slice(0, 2).toUpperCase();
    }
    if (words.length === 1) {
      const word = words[0];
      return (word.length <= 3 ? word : word.slice(0, 2)).toUpperCase();
    }
    return words
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  });
}
