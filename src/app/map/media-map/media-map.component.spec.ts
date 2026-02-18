import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaMapComponent } from './media-map.component';

describe('MediaMapComponent', () => {
  let component: MediaMapComponent;
  let fixture: ComponentFixture<MediaMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaMapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
