import {Component, HostListener} from '@angular/core';
import {HeaderComponent} from "../shared-components/header/header.component";
import {AboutComponent} from "./about/about.component";
import {ServicesComponent} from "./services/services.component";
import {SpecialistsComponent} from "./specialists/specialists.component";
import {Router, RouterOutlet} from "@angular/router";
import {FooterComponent} from "../shared-components/footer/footer.component";
import {MediaAboutComponent} from "./about/media-about/media-about.component";
import {MediaFooterComponent} from "../shared-components/footer/media-footer/media-footer.component";
import {MediaHeaderComponent} from "../shared-components/header/media-header/media-header.component";
import {MediaServicesComponent} from "./services/media-services/media-services.component";
import {MediaSpecialistsComponent} from "./specialists/media-specialists/media-specialists.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeaderComponent,
    AboutComponent,
    ServicesComponent,
    SpecialistsComponent,
    RouterOutlet,
    FooterComponent,
    MediaAboutComponent,
    MediaFooterComponent,
    MediaHeaderComponent,
    MediaServicesComponent,
    MediaSpecialistsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected isMobileView = false; // track current mode

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.windowChecker();
  }

  constructor() {
    this.windowChecker();
  }

  private windowChecker() {
    const isMobile = window.innerWidth < 769;
    if (this.isMobileView !== isMobile) {
      this.isMobileView = isMobile;
    }
  }
}
