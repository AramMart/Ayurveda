import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../services/language.service';
import hy from '../../assets/i18n/hy.json';
import en from '../../assets/i18n/en.json';
import ru from '../../assets/i18n/ru.json';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  private translations: any = { hy, en, ru };
  private currentLang = 'hy';

  constructor(private langService: LanguageService) {
    this.langService.lang$.subscribe(lang => {
      this.currentLang = lang;
    });
  }

  transform(key: string): string {
    const keys = key.split('.');
    let value = this.translations[this.currentLang];

    for (let k of keys) {
      if (value && typeof value === 'object') value = value[k];
      else return key;
    }
    return value || key;
  }
}
