import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaSpecialistsComponent } from './media-specialists.component';

describe('MediaSpecialistsComponent', () => {
  let component: MediaSpecialistsComponent;
  let fixture: ComponentFixture<MediaSpecialistsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaSpecialistsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaSpecialistsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
