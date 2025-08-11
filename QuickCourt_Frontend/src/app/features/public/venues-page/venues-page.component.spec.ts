import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenuesPageComponent } from './venues-page.component';

describe('VenuesPageComponent', () => {
  let component: VenuesPageComponent;
  let fixture: ComponentFixture<VenuesPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VenuesPageComponent]
    });
    fixture = TestBed.createComponent(VenuesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
