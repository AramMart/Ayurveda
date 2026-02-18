import {Component, HostListener} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";
import {Router, RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Ayurveda';

  constructor(private translate: TranslateService,private router: Router) {
    const savedLang = localStorage.getItem('lang') || 'hy';
    this.translate.setDefaultLang('hy');
    this.translate.use(savedLang);
  }



}
