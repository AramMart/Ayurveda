import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaAboutComponent } from './media-about.component';

describe('MediaAboutComponent', () => {
  let component: MediaAboutComponent;
  let fixture: ComponentFixture<MediaAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaAboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
