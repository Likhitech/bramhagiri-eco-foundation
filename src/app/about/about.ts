import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit, OnDestroy {
  active = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() { this.play(); }
  ngOnDestroy() { this.pause(); }

  play() {
    this.pause();
    this.timer = setInterval(
      () => this.active.update(v => (v + 1) % this.cards.length),
      4000
    );
  }

  pause() {
    if (this.timer) clearInterval(this.timer);
  }

   set(i: number) {
    this.active.set(i);
    this.play();
  }

  cards = [
    {
      tag: 'The Landscape',
      title: 'Brahmagiri Range',
      img: 'images/about/aboutus-brahmagiri.png',
      text: 'Brahmagiri is a mountain range in the Western Ghats of southern India. River Cauvery (Kaveri thayi/mother), the lifeline of southern India, originates in the Brahmagiri Range. The Brahmagiri Wildlife Sanctuary, named after this mountain range spreads across 181 km2 area, and comprises some of the most bio-diverse evergreen/semi-green forests and shola grasslands.',
    },
    {
      tag: 'Who We Are',
      title: 'Bramhagiri Eco Foundation (BEF)',
      img: 'images/about/aboutus-river.png',
      text: 'Bramhagiri Eco Foundation is a not-for-profit Section 8 organisation was founded in 2022 with initial operations in the regions around Brahmagiri Wildlife Sanctuary in Coorg district in Karnataka.',
    },
    {
      tag: 'Our Purpose',
      title: 'Vision',
      img: 'images/about/aboutus-flycatcher.png',
      text: 'The foundation was named after the Brahmagiri mountain range and wildlife sanctuary, and has the core objective of protecting the long term ecological well being of the Brahmagiri Wildlife Sanctuary initially, and later other critical habitats in the region and beyond.',
    },
    {
      tag: 'Our Hub',
      title: 'CHEER',
      img: 'images/about/aboutus-sholakili.png',
      text: 'The state-of-the-art Community Hub for Education, Empowerment and Research (CHEER) of BEF, adjoining Brahmagiri Wildlife Sanctuary, will be the nerve centre for activities centred around re-wilding/buffer creation, wildlife diversity research, conservation education and engagement with indigenous forest dwelling communities.',
    },
  ];
}