import { Component } from '@angular/core';
import {TranslatePipe} from "../../../pipes/translate.pipe";
import {UpperCasePipe} from "@angular/common";

@Component({
  selector: 'app-media-about',
  standalone: true,
  imports: [
    TranslatePipe,
    UpperCasePipe
  ],
  templateUrl: './media-about.component.html',
  styleUrl: './media-about.component.scss'
})
export class MediaAboutComponent {

}
