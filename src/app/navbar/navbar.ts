import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  scrolled = false;
  menuOpen = false;
  active = 'home';
  private ticking = false;

  links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'team', label: 'Team' },
    { id: 'help', label: 'How We Can Help' },
    { id: 'contact', label: 'Contact Us' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.scrolled = window.scrollY > 50;
      for (const l of this.links) {
        const el = document.getElementById(l.id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 140 && r.bottom > 140) this.active = l.id;
        }
      }
      this.ticking = false;
    });
  }

  go(id: string) {
    this.menuOpen = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}