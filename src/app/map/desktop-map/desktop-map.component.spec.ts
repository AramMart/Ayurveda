import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesktopMapComponent } from './desktop-map.component';

describe('DesktopMapComponent', () => {
  let component: DesktopMapComponent;
  let fixture: ComponentFixture<DesktopMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesktopMapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesktopMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
