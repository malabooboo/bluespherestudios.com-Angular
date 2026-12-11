import {DOCUMENT} from '@angular/common';
import {Directive, ElementRef, HostListener, Inject, Input} from '@angular/core';

@Directive({
  selector: '[scrollTo]',
  standalone: false
})
export class ScrollToDirective {
  @Input() scrollTargetSelector?: string;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    @Inject(DOCUMENT) private document: Document
  ) {}

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    const selector =
      this.scrollTargetSelector ||
      this.elementRef.nativeElement.getAttribute('href');

    if (!selector || !selector.startsWith('#')) {
      return;
    }

    const target = this.document.querySelector(selector);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }
}
