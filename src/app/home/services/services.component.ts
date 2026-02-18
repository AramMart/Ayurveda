import { Component, OnDestroy, OnInit, HostListener } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface ServiceItem {
  id: number;
  image: string;
  price: string;
  titleKey: string;
  shortDescriptionKey: string;
  fullDescriptionKey: string;
}

const ANIMATION_DURATION = 800; // ms

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [NgFor, NgIf, TranslatePipe],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  animations: [
    trigger('slideAnimation', [
      transition('* => *', [
        animate(`${ANIMATION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`)
      ])
    ])
  ]
})
export class ServicesComponent implements OnInit, OnDestroy {

  services: ServiceItem[] = [
    { 
      id: 1,
      image: 'assets/services_images/1.jpg',
      price: '25 000/30 000',
      titleKey: 'SERVICES.SLIDER.SERVICE1.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE1.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE1.FULL_DESCRIPTION'
    },
    { 
      id: 2,
      image: 'assets/services_images/2.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE2.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE2.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE2.FULL_DESCRIPTION'
    },
    { 
      id: 3,
      image: 'assets/services_images/3.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE3.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE3.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE3.FULL_DESCRIPTION'
    },
    { 
      id: 4,
      image: 'assets/services_images/4.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE4.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE4.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE4.FULL_DESCRIPTION'
    },
    { 
      id: 5,
      image: 'assets/services_images/5.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE5.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE5.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE5.FULL_DESCRIPTION'
    },
    { 
      id: 6,
      image: 'assets/services_images/6.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE6.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE6.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE6.FULL_DESCRIPTION'
    },
    { 
      id: 7,
      image: 'assets/services_images/7.jpg',
      price: '40 000',
      titleKey: 'SERVICES.SLIDER.SERVICE7.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE7.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE7.FULL_DESCRIPTION'
    },
    { 
      id: 8,
      image: 'assets/services_images/8.jpg',
      price: '25 000/30 000',
      titleKey: 'SERVICES.SLIDER.SERVICE8.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE8.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE8.FULL_DESCRIPTION'
    },
    { 
      id: 9,
      image: 'assets/services_images/9.jpg',
      price: '22 000/27 000',
      titleKey: 'SERVICES.SLIDER.SERVICE9.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE9.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE9.FULL_DESCRIPTION'
    },
    { 
      id: 10,
      image: 'assets/services_images/10.jpg',
      price: '25 000',
      titleKey: 'SERVICES.SLIDER.SERVICE10.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE10.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE10.FULL_DESCRIPTION'
    },
    { 
      id: 11,
      image: 'assets/services_images/11.jpg',
      price: '18 000',
      titleKey: 'SERVICES.SLIDER.SERVICE11.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE11.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE11.FULL_DESCRIPTION'
    },
    { 
      id: 12,
      image: 'assets/services_images/12.jpg',
      price: '23 000',
      titleKey: 'SERVICES.SLIDER.SERVICE12.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE12.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE12.FULL_DESCRIPTION'
    },
    { 
      id: 13,
      image: 'assets/services_images/13.jpg',
      price: '28 000',
      titleKey: 'SERVICES.SLIDER.SERVICE13.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE13.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE13.FULL_DESCRIPTION'
    },
    { 
      id: 14,
      image: 'assets/services_images/14.jpg',
      price: '24 000/29 000',
      titleKey: 'SERVICES.SLIDER.SERVICE14.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE14.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE14.FULL_DESCRIPTION'
    },
    { 
      id: 15,
      image: 'assets/services_images/15.jpg',
      price: '22 000',
      titleKey: 'SERVICES.SLIDER.SERVICE15.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE15.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE15.FULL_DESCRIPTION'
    },
    { 
      id: 16,
      image: 'assets/services_images/16.jpg',
      price: '22 000',
      titleKey: 'SERVICES.SLIDER.SERVICE16.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE16.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE16.FULL_DESCRIPTION'
    },
    { 
      id: 17,
      image: 'assets/services_images/17.jpg',
      price: '22 000',
      titleKey: 'SERVICES.SLIDER.SERVICE17.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE17.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE17.FULL_DESCRIPTION'
    },
    { 
      id: 18,
      image: 'assets/services_images/18.jpg',
      price: '24 000',
      titleKey: 'SERVICES.SLIDER.SERVICE18.TITLE',
      shortDescriptionKey: 'SERVICES.SLIDER.SERVICE18.SHORT_DESCRIPTION',
      fullDescriptionKey: 'SERVICES.SLIDER.SERVICE18.FULL_DESCRIPTION'
    },
  ];

  activeIndex = 0;
  isTransitioning = false;
  isInitialized = false;
  isDescriptionExpanded = false;
  private transitionTimeout: ReturnType<typeof setTimeout> | null = null;
  private preloadedImages = new Set<string>();

  ngOnInit(): void {
    // Preload initial images for smooth display
    this.preloadInitialImages();
    // Preload adjacent images
    this.preloadAdjacentImages();
    // Mark as initialized immediately so images show without delay
    this.isInitialized = true;
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (this.isTransitioning) return;
    
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }

  get visibleServices(): ServiceItem[] {
    if (this.services.length === 0) {
      return [];
    }
    const len = this.services.length;
    const prevIndex = (this.activeIndex - 1 + len) % len;
    const nextIndex = (this.activeIndex + 1) % len;
    return [this.services[prevIndex], this.services[this.activeIndex], this.services[nextIndex]];
  }

  prev(): void {
    if (this.isTransitioning || this.services.length === 0) return;
    this.isTransitioning = true;
    const len = this.services.length;
    const newIndex = (this.activeIndex - 1 + len) % len;
    this.activeIndex = newIndex;
    this.isDescriptionExpanded = false;
    this.preloadAdjacentImages();
    this.clearTransitionTimeout();
    this.transitionTimeout = setTimeout(() => {
      this.isTransitioning = false;
      this.transitionTimeout = null;
    }, ANIMATION_DURATION);
  }

  next(): void {
    if (this.isTransitioning || this.services.length === 0) return;
    this.isTransitioning = true;
    const len = this.services.length;
    const newIndex = (this.activeIndex + 1) % len;
    this.activeIndex = newIndex;
    this.isDescriptionExpanded = false;
    this.preloadAdjacentImages();
    this.clearTransitionTimeout();
    this.transitionTimeout = setTimeout(() => {
      this.isTransitioning = false;
      this.transitionTimeout = null;
    }, ANIMATION_DURATION);
  }

  goToSlide(index: number): void {
    if (
      this.isTransitioning || 
      index === this.activeIndex || 
      index < 0 || 
      index >= this.services.length
    ) {
      return;
    }
    this.isTransitioning = true;
    this.activeIndex = index;
    this.isDescriptionExpanded = false;
    this.preloadAdjacentImages();
    this.clearTransitionTimeout();
    this.transitionTimeout = setTimeout(() => {
      this.isTransitioning = false;
      this.transitionTimeout = null;
    }, ANIMATION_DURATION);
  }

  trackByImage(index: number, item: ServiceItem): string {
    return item.image;
  }

  toggleExpand(): void {
    this.isDescriptionExpanded = !this.isDescriptionExpanded;
  }

  getActiveService(): ServiceItem {
    return this.services[this.activeIndex];
  }


  private preloadInitialImages(): void {
    const initialImages = this.visibleServices.map(service => service.image);
    initialImages.forEach(imageSrc => {
      if (!this.preloadedImages.has(imageSrc)) {
        const img = new Image();
        img.src = imageSrc;
        this.preloadedImages.add(imageSrc);
      }
    });
  }

  private preloadAdjacentImages(): void {
    const len = this.services.length;
    const prevIndex = (this.activeIndex - 1 + len) % len;
    const nextIndex = (this.activeIndex + 1) % len;
    const prevPrevIndex = (this.activeIndex - 2 + len) % len;
    const nextNextIndex = (this.activeIndex + 2) % len;

    [prevIndex, nextIndex, prevPrevIndex, nextNextIndex].forEach(index => {
      const imageSrc = this.services[index].image;
      if (!this.preloadedImages.has(imageSrc)) {
        const img = new Image();
        img.src = imageSrc;
        this.preloadedImages.add(imageSrc);
      }
    });
  }

  private clearTransitionTimeout(): void {
    if (this.transitionTimeout !== null) {
      clearTimeout(this.transitionTimeout);
      this.transitionTimeout = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTransitionTimeout();
  }
}
