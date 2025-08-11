import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilityApprovalComponent } from './facility-approval.component';

describe('FacilityApprovalComponent', () => {
  let component: FacilityApprovalComponent;
  let fixture: ComponentFixture<FacilityApprovalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacilityApprovalComponent]
    });
    fixture = TestBed.createComponent(FacilityApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
