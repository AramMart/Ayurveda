import { Component, HostListener } from '@angular/core';
import { TranslatePipe } from "../../pipes/translate.pipe";
import { YandexMapComponent } from "../yandex-map/yandex-map.component";
import { MediaFooterComponent } from "../../shared-components/footer/media-footer/media-footer.component";
import { LanguageService } from "../../services/language.service";
import { Router } from "@angular/router";
import {NgIf} from "@angular/common";
import {MediaHeaderComponent} from "../../shared-components/header/media-header/media-header.component";
import {HeaderComponent} from "../../shared-components/header/header.component";

@Component({
  selector: 'app-media-map',
  standalone: true,
  imports: [
    TranslatePipe,
    YandexMapComponent,
    MediaFooterComponent,
    NgIf,
    MediaHeaderComponent,
    HeaderComponent,
  ],
  templateUrl: './media-map.component.html',
  styleUrls: ['./media-map.component.scss']
})
export class MediaMapComponent {
  isMenuOpen = false;
  showLangs = false;

  constructor(private router: Router, public langService: LanguageService) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
  navigateToSection(sectionId: string): void {
    this.isMenuOpen = false;
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }

  toggleLangMenu(): void {
    this.showLangs = !this.showLangs;
  }

  changeLang(lang: string): void {
    this.langService.setLang(lang);
    this.showLangs = false;
  }

  get currentLang(): string {
    return this.langService.currentLang;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('.overlay_langs') || target.closest('.lang-item');
    if (!clickedInside) this.showLangs = false;
  }
}
