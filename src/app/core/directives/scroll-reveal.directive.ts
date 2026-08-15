import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Fades + slides an element in the first time it enters the viewport, then stops
 * watching it (the reveal only plays once). Pairs with the `[data-reveal]` /
 * `.is-visible` CSS in `styles.scss`, which does the actual animating — this directive
 * only toggles the class at the right time, so no animation library is needed.
 *
 * Usage: `<div appScrollReveal>...</div>` or `<div [appScrollReveal]="i">...</div>` to
 * stagger a list, where `i` is the item's index (delays it by `i * 80ms`).
 */
@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly appScrollReveal = input<number>(0);

  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const el = this.elementRef.nativeElement;
    el.setAttribute('data-reveal', '');

    const staggerIndex = this.appScrollReveal();
    if (staggerIndex) {
      el.style.transitionDelay = `${staggerIndex * 80}ms`;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          this.observer?.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
