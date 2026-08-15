import { Component, OnDestroy, OnInit, input, signal } from '@angular/core';

/**
 * Cycles through `words`, typing each one out character-by-character, pausing, then
 * deleting it before moving to the next. Used for the rotating role list in the hero.
 *
 * Accessibility: the animated text is `aria-hidden`, with the full word list exposed
 * once via a visually-hidden node so screen readers get one clean read instead of a
 * stream of partial words. Under `prefers-reduced-motion`, words switch instantly
 * instead of typing character-by-character.
 */
@Component({
  selector: 'app-typewriter',
  standalone: true,
  template: `
    <span class="typewriter">
      <span class="typewriter__visible" aria-hidden="true">{{ displayText() }}</span
      ><span class="typewriter__cursor" aria-hidden="true"></span>
      <span class="typewriter__sr-only">{{ words().join(', ') }}</span>
    </span>
  `,
  styleUrl: './typewriter.component.scss',
})
export class TypewriterComponent implements OnInit, OnDestroy {
  readonly words = input.required<string[]>();
  readonly typingSpeedMs = input(55);
  readonly deletingSpeedMs = input(28);
  readonly pauseMs = input(1700);

  protected readonly displayText = signal('');

  private readonly prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private timeoutId?: ReturnType<typeof setTimeout>;
  private wordIndex = 0;

  ngOnInit(): void {
    if (this.prefersReducedMotion) {
      this.cycleInstantly();
    } else {
      this.typeNext();
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.timeoutId);
  }

  private cycleInstantly(): void {
    const words = this.words();
    this.displayText.set(words[0] ?? '');
    this.timeoutId = setTimeout(() => {
      this.wordIndex = (this.wordIndex + 1) % words.length;
      this.cycleInstantly();
    }, this.pauseMs());
  }

  private typeNext(charIndex = 0): void {
    const word = this.words()[this.wordIndex];
    this.displayText.set(word.slice(0, charIndex));

    if (charIndex < word.length) {
      this.timeoutId = setTimeout(() => this.typeNext(charIndex + 1), this.typingSpeedMs());
    } else {
      this.timeoutId = setTimeout(() => this.deleteNext(word.length), this.pauseMs());
    }
  }

  private deleteNext(charIndex: number): void {
    this.displayText.set(this.words()[this.wordIndex].slice(0, charIndex));

    if (charIndex > 0) {
      this.timeoutId = setTimeout(() => this.deleteNext(charIndex - 1), this.deletingSpeedMs());
    } else {
      this.wordIndex = (this.wordIndex + 1) % this.words().length;
      this.timeoutId = setTimeout(() => this.typeNext(), 220);
    }
  }
}
