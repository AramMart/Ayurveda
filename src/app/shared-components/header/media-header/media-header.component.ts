import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit
} from '@angular/core';

import { NgIf } from "@angular/common";
import { TranslatePipe } from "../../../pipes/translate.pipe";
import { LanguageService } from '../../../services/language.service';
import { Router } from "@angular/router";
import { HeaderComponent } from "../header.component";

@Component({
  selector: 'app-media-header',
  standalone: true,
  imports: [NgIf, TranslatePipe],
  templateUrl: './media-header.component.html',
  styleUrls: ['./media-header.component.scss']
})
export class MediaHeaderComponent
  extends HeaderComponent
  implements AfterViewInit {

  isMenuOpen = false;


  constructor(
    langService: LanguageService,
    router: Router
  ) {
    super(langService, router);
  }

   override ngAfterViewInit(): void {
    setTimeout(() => {
      this.playHeaderVideo();
    }, 100);
  }

  private playHeaderVideo(): void {
    if (!this.headerVideo?.nativeElement) return;

    const video = this.headerVideo.nativeElement;

    video.muted = true;
    video.playsInline = true;

    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // browser autoplay policy — silent fail
      });
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToSection(sectionId: string): void {
    this.isMenuOpen = false;
    this.router.navigate(['/'], {
      fragment: sectionId
    });
  }

  get currentLang(): string {
    return this.langService.currentLang;
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
