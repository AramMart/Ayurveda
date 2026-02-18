import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Pipe({
  name: 'languageChecker',
  standalone: true,
  pure: false
})
export class LanguageCheckerPipe implements PipeTransform {
  constructor(private langService: LanguageService) {}

  transform(key: string): string {
    console.log(key)
    return this.langService.currentLang === key ? '117px' : '173px';
  }
}
