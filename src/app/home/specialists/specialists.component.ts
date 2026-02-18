import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { SOCIAL_LINKS } from '../../shared-components/constants/social-links.constants';
import { trigger, transition, style, animate } from '@angular/animations';

type SocialType = keyof typeof SOCIAL_LINKS;
interface SocialIcon {
  type: SocialType;
  img: string;
  alt: string;
}

interface Specialist {
  img: string;
  name: string;
  title: string;
  description: string;
  social: SocialIcon[];
}

@Component({
  selector: 'app-specialists',
  standalone: true,
  imports: [TranslatePipe, NgFor],
  templateUrl: './specialists.component.html',
  styleUrls: ['./specialists.component.scss'],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class SpecialistsComponent implements OnInit {

  readonly socialLinks = SOCIAL_LINKS;

  specialists: Specialist[] = [
    {
      img: 'assets/images/specialist_1.jpeg',
      name: 'TRUST.SPECIALISTS.SPECIALIST1.NAME',
      title: 'TRUST.SPECIALISTS.SPECIALIST1.TITLE',
      description: 'TRUST.SPECIALISTS.SPECIALIST1.DESCRIPTION',
      social: [
        {
          type: 'facebook',
          img: 'assets/icons/facebook.svg',
          alt: 'Facebook',
        },
        {
          type: 'instagram',
          img: 'assets/icons/instagram.svg',
          alt: 'Instagram',
        },
      ],
    },
    {
      img: 'assets/images/specialist_2.jpeg',
      name: 'TRUST.SPECIALISTS.SPECIALIST2.NAME',
      title: 'TRUST.SPECIALISTS.SPECIALIST2.TITLE',
      description: 'TRUST.SPECIALISTS.SPECIALIST2.DESCRIPTION',
      social: [
        {
          type: 'facebook',
          img: 'assets/icons/facebook.svg',
          alt: 'Facebook',
        },
        {
          type: 'instagram',
          img: 'assets/icons/instagram.svg',
          alt: 'Instagram',
        },
      ],
    },
    {
      img: 'assets/images/specialist_3.jpeg',
      name: 'TRUST.SPECIALISTS.SPECIALIST3.NAME',
      title: 'TRUST.SPECIALISTS.SPECIALIST3.TITLE',
      description: 'TRUST.SPECIALISTS.SPECIALIST2.DESCRIPTION',
      social: [
        {
          type: 'facebook',
          img: 'assets/icons/facebook.svg',
          alt: 'Facebook',
        },
        {
          type: 'instagram',
          img: 'assets/icons/instagram.svg',
          alt: 'Instagram',
        },
      ],
    },
    {
      img: 'assets/images/specialist_4.jpg',
      name: 'TRUST.SPECIALISTS.SPECIALIST4.NAME',
      title: 'TRUST.SPECIALISTS.SPECIALIST4.TITLE',
      description: 'TRUST.SPECIALISTS.SPECIALIST4.DESCRIPTION',
      social: [
        {
          type: 'facebook',
          img: 'assets/icons/facebook.svg',
          alt: 'Facebook',
        },
        {
          type: 'instagram',
          img: 'assets/icons/instagram.svg',
          alt: 'Instagram',
        },
      ],
    },

  ];

  visibleSpecialists: Specialist[] = [];
  currentIndex = 0;
  isTransitioning = false;

  ngOnInit(): void {
    this.updateVisible();
  }

  updateVisible(): void {
    this.visibleSpecialists = this.specialists.slice(
      this.currentIndex,
      this.currentIndex + 3
    );
  }

  next(): void {
    if (this.isTransitioning || this.currentIndex + 3 >= this.specialists.length) {
      return;
    }
    this.isTransitioning = true;
    this.currentIndex++;
    this.updateVisible();
    setTimeout(() => {
      this.isTransitioning = false;
    }, 400);
  }

  prev(): void {
    if (this.isTransitioning || this.currentIndex <= 0) {
      return;
    }
    this.isTransitioning = true;
    this.currentIndex--;
    this.updateVisible();
    setTimeout(() => {
      this.isTransitioning = false;
    }, 400);
  }
}
