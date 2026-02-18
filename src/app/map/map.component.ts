import {Component, HostListener} from '@angular/core';
import {MediaMapComponent} from "./media-map/media-map.component";
import {DesktopMapComponent} from "./desktop-map/desktop-map.component";

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [
    MediaMapComponent,
    DesktopMapComponent
  ],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent {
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
