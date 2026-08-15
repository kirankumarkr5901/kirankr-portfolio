import { Component, input } from '@angular/core';

/**
 * Stylized geometric portrait used as the site's logo mark (navbar) and, in a bolder
 * simplified form, as the favicon.
 *
 * Built as inline SVG rather than an image file so it inherits the active theme — the
 * gradient stops and face fill reference the same CSS custom properties as the rest of
 * the UI, so it recolours instantly when the theme toggles, and it stays crisp at any
 * size. Geometry is tuned to stay legible down to ~28px.
 */
@Component({
  selector: 'app-avatar',
  standalone: true,
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
})
export class AvatarComponent {
  /** Rendered edge length in px. */
  readonly size = input(38);
  /** Decorative by default; pass a label when the avatar is the only content of a link. */
  readonly label = input<string | undefined>();
}
