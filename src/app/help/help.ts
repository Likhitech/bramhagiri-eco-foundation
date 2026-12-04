import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-help',
  imports: [Reveal],
  templateUrl: './help.html',
  styleUrl: './help.css',
})
export class Help implements OnInit, OnDestroy {
  active = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  items = [
    {
      icon: 'fa-seedling',
      short: 'Re-wilding and Buffer Creation',
      title: 'Re-wilding and Buffer Creation',
      img: 'images/help/help-flower.png',
      text: 'Protected areas all across India are under threat from encroachment, poaching and illegal grazing. BEF has started acquiring degraded farmlands adjoining protected areas with the objective of creating a buffer that acts as a barrier against encroachment and other illegal activities. The idea is to engage the erstwhile owners of the acquired land in conservation related livelihood activities to avoid displacement issues.',
    },
    {
      icon: 'fa-microscope',
      short: 'Biodiversity Research',
      title: 'Biodiversity Research',
      img: 'images/help/help-kingfisher.png',
      text: 'Research and monitoring of Biodiversity in the buffer areas will help us understand how to bring the degrade lands back to an ecologically rich state. We hope that empirical data based approaches will help us protect natural corridors and restore native ecosystems.',
    },
    {
      icon: 'fa-people-group',
      short: 'Engagement with Indigenous Communities',
      title: 'Engagement with Indigenous Communities',
      img: 'images/help/help-buzzard.png',
      text: 'The indigenous tribal communities of India have been guardians of the forests and have a true understanding of sustainability. We believe that they have to be engaged more in the conservation and monitoring of our few remaining ecosystems. We envision facilitating access to better education, healthcare and conservation techniques to these groups.',
    },
    {
      icon: 'fa-graduation-cap',
      short: 'Education and Experiential Learning',
      title: 'Education and Experiential Learning',
      img: 'images/help/aboutus_eco.png',
      text: 'School children and youngsters represent the future of conservation efforts, and we have lined up activities such as bird/butterfly/reptile workshops, training of educators, summer camps, internships etc to groom the next generation. We will also engage with corporates willing to partner with us in CSR funded activities that align with our core interventions.',
    },
  ];

  current = computed(() => [this.items[this.active()]]);

  ngOnInit() { this.play(); }
  ngOnDestroy() { this.pause(); }

  play() {
    this.pause();
    this.timer = setInterval(
      () => this.active.update(v => (v + 1) % this.items.length),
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

  go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}