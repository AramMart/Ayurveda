import { Component } from '@angular/core';
import {TranslatePipe} from "../../../pipes/translate.pipe";
import {RouterLink} from "@angular/router";
import {map} from "rxjs";
import { SOCIAL_LINKS } from '../../constants/social-links.constants';

@Component({
  selector: 'app-media-footer',
  standalone: true,
  imports: [
    TranslatePipe,
    RouterLink
  ],
  templateUrl: './media-footer.component.html',
  styleUrl: './media-footer.component.scss'
})
export class MediaFooterComponent {

  protected readonly map = map;
  readonly socialLinks = SOCIAL_LINKS;
}
