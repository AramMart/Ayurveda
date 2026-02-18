import { AfterViewInit, Component } from '@angular/core';
declare const ymaps: any;

@Component({
  selector: 'app-yandex-map',
  standalone: true,
  templateUrl: './yandex-map.component.html',
  styleUrl: './yandex-map.component.scss'
})
export class YandexMapComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    ymaps.ready(() => {
      const map = new ymaps.Map('yandex-map', {
        center: [40.193932, 44.537850],
        zoom: 17
      });

      const placemark = new ymaps.Placemark(
        [40.193932, 44.537850],
        { balloonContent: 'Ayurveda & Spa — Սերո Խանզադյան 101/103' }
      );

      map.geoObjects.add(placemark);
    });
  }
}
