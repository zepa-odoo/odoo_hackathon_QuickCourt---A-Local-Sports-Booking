import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourtManagementComponent } from './court-management.component';

describe('CourtManagementComponent', () => {
  let component: CourtManagementComponent;
  let fixture: ComponentFixture<CourtManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourtManagementComponent]
    });
    fixture = TestBed.createComponent(CourtManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
