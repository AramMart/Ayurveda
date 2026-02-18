import { Component } from '@angular/core';
import {FooterComponent} from "../../shared-components/footer/footer.component";
import {HeaderComponent} from "../../shared-components/header/header.component";
import {TranslatePipe} from "../../pipes/translate.pipe";
import {YandexMapComponent} from "../yandex-map/yandex-map.component";

@Component({
  selector: 'app-desktop-map',
  standalone: true,
    imports: [
        FooterComponent,
        HeaderComponent,
        TranslatePipe,
        YandexMapComponent
    ],
  templateUrl: './desktop-map.component.html',
  styleUrl: './desktop-map.component.scss'
})
export class DesktopMapComponent {

}
