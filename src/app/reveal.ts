import { Directive, ElementRef, OnInit, inject } from '@angular/core';

@Directive({ selector: '[reveal]' })
export class Reveal implements OnInit {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);

  ngOnInit() {
    const e = this.el.nativeElement;
    e.classList.add('reveal');
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        e.classList.add('visible');
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(e);
  }
}