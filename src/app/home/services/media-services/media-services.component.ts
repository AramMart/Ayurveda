import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from "../../../pipes/translate.pipe";
import { UpperCasePipe, NgFor, NgIf } from "@angular/common";

interface MediaService {
  id: number;
  image: string;
  price: string;
  titleKey: string;
  shortDescriptionKey: string;
  fullDescriptionKey: string;
}

@Component({
  selector: 'app-media-services',
  standalone: true,
  imports: [
    TranslatePipe,
    UpperCasePipe,
    NgFor,
    NgIf,
  ],
  templateUrl: './media-services.component.html',
  styleUrls: ['./media-services.component.scss']
})
export class MediaServicesComponent implements OnInit {

  services: MediaService[] = [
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

  currentIndex = 0;
  isTransitioning = false;
  isDescriptionExpanded = false;
  private touchStartX = 0;
  private touchEndX = 0;
  private swipeThreshold = 50;

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
  }

  onTouchMove(event: TouchEvent): void {
    this.touchEndX = event.touches[0].clientX;
  }

  onTouchEnd(): void {
    if (this.isTransitioning) return;

    const deltaX = this.touchStartX - this.touchEndX;

    if (Math.abs(deltaX) > this.swipeThreshold) {
      if (deltaX > 0) {
        // swipe left → next
        this.next();
      } else {
        // swipe right → prev
        this.prev();
      }
    }

    this.touchStartX = 0;
    this.touchEndX = 0;
  }


  ngOnInit(): void {
    // Preload initial images
    this.visibleServices.forEach(service => {
      const img = new Image();
      img.src = service.image;
    });
  }

  get visibleServices(): MediaService[] {
    if (this.services.length === 0) {
      return [];
    }
    const len = this.services.length;
    const prevIndex = (this.currentIndex - 1 + len) % len;
    const nextIndex = (this.currentIndex + 1) % len;
    return [this.services[prevIndex], this.services[this.currentIndex], this.services[nextIndex]];
  }

  getActiveService(): MediaService {
    return this.services[this.currentIndex];
  }

  next() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentIndex = (this.currentIndex + 1) % this.services.length;
    this.isDescriptionExpanded = false;
    this.preloadAdjacentImages();
    setTimeout(() => {
      this.isTransitioning = false;
    }, 400);
  }

  prev() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentIndex = (this.currentIndex - 1 + this.services.length) % this.services.length;
    this.isDescriptionExpanded = false;
    this.preloadAdjacentImages();
    setTimeout(() => {
      this.isTransitioning = false;
    }, 400);
  }

  toggleExpand(): void {
    this.isDescriptionExpanded = !this.isDescriptionExpanded;
  }

  private preloadAdjacentImages(): void {
    const len = this.services.length;
    const prevIndex = (this.currentIndex - 1 + len) % len;
    const nextIndex = (this.currentIndex + 1) % len;
    [prevIndex, nextIndex].forEach(index => {
      const img = new Image();
      img.src = this.services[index].image;
    });
  }
}
