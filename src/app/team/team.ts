import { Component } from '@angular/core';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-team',
  imports: [Reveal],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team {
    members = [
    {
      name: 'Dr. Murthy M R',
      role: 'Founder & Director',
      img: 'images/team/murthy-round.png',
      bio: 'A senior IT industry veteran who pivoted from an educational background in Life Sciences, and was till recently a director at a large IT company. He brings project management expertise (PRINCE2 and ITIL4 certified), AI/ML and Data Tech expertise. Murthy has developed a deep understanding of conservation and biodiversity, and firmly believes in the extensive use of technology interventions to protect and monitor our ecosystems.',
    },
    {
      name: 'Punardeepti Deevakonda',
      role: 'Director',
      img: 'images/team/deepti-rounds.png',
      bio: 'A US trained and certified early childhood educator. She has a passion for enabling better life outcomes in resource constrained indigenous communities through access to better education and healthcare.',
    },
    {
      name: 'Surya Rao RPKS',
      role: 'Director',
      img: 'images/team/surya-rounds.png',
      bio: 'A successful water-tech entrepreneur operating in the medical equipment and research industry. He started his water-tech venture after senior leadership experience in the US, India and Kuwait. A long term volunteer for wildlife conservation, Surya looks at conservation from the POV of water and air quality, and wishes to increase awareness about the long term economic value of protecting our forests.',
    },
  ];
}