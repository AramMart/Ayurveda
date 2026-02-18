import { Component } from '@angular/core';
import {TranslatePipe} from "../../pipes/translate.pipe";
import {RouterLink} from "@angular/router";
import { SOCIAL_LINKS } from '../constants/social-links.constants';
import {LanguageService} from "../../services/language.service";
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    TranslatePipe,
    RouterLink
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly socialLinks = SOCIAL_LINKS;

  constructor(private translateService: LanguageService) {}

  get contactUsFontSize(): string {
    return this.translateService.currentLang === 'ru' ? '117px' : '173px';
  }
}
