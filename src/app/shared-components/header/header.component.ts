import {
  Component,
  HostListener,
  Input,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { TranslatePipe } from "../../pipes/translate.pipe";
import { NgIf } from "@angular/common";
import { LanguageService } from '../../services/language.service';
import { Router } from "@angular/router";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TranslatePipe, NgIf],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements AfterViewInit, OnDestroy {

  @Input() fromHomePage = true;
  @Input() minimal = false;

  @Input() icons = {
    globe: 'assets/icons/globe.svg',
    arrow: 'assets/icons/vector.svg',
    arrowClosed: 'assets/icons/closed_vector.svg'
  };

  @ViewChild('headerVideo') headerVideo?: ElementRef<HTMLVideoElement>;

  protected intersectionObserver?: IntersectionObserver;
  protected scrollHandler?: () => void;

  showLangs = false;

  constructor(
    protected langService: LanguageService,
    protected router: Router
  ) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.setupVideoObserver();
    }, 100);
  }

  private setupVideoObserver(): void {
    if (!this.headerVideo?.nativeElement) return;

    const video = this.headerVideo.nativeElement;
    video.muted = true;
    video.playsInline = true;

    video.play().catch(() => {
      // autoplay might be blocked — ignore
    });
  }

  toggleLangMenu(): void {
    this.showLangs = !this.showLangs;
  }

  changeLang(lang: string): void {
    this.langService.setLang(lang);
    localStorage.setItem('lang', lang);
    this.showLangs = false;
  }

  scrollTo(sectionId: string): void {
    this.router.navigate(['/'], {
      fragment: sectionId
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInside =
      target.closest('#right_menu') || target.closest('.icons');

    if (!clickedInside) {
      this.showLangs = false;
    }
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  goToVisit(): void {
    window.open('https://n1415066.alteg.io', '_blank');
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }
}
