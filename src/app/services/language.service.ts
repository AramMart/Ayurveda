import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private _lang = new BehaviorSubject<string>('hy');
  lang$ = this._lang.asObservable();

  get currentLang() {
    return this._lang.value;
  }

  setLang(lang: string) {
    this._lang.next(lang);
  }
}
