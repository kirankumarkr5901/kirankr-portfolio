import { Component, signal } from '@angular/core';
import { PROFILE } from '../../shared/data/portfolio-data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

const TOAST_DURATION_MS = 2400;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly toastMessage = signal<string | null>(null);

  private toastTimeoutId?: ReturnType<typeof setTimeout>;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.showToast('Email copied to clipboard!');
    } catch {
      // Clipboard API can be blocked (insecure context, missing permission) — fall back
      // to just surfacing the address so the user isn't left with a silently broken button.
      this.showToast(this.profile.email);
    }
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    clearTimeout(this.toastTimeoutId);
    this.toastTimeoutId = setTimeout(() => this.toastMessage.set(null), TOAST_DURATION_MS);
  }
}
