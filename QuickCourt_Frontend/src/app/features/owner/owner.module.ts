import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'; 
import { SharedModule } from '../../shared/shared.module';
import { OwnerRoutingModule } from './owner-routing.module';
import { OwnerDashboardComponent } from './owner-dashboard/owner-dashboard.component';
import { FacilityManagementComponent } from './facility-management/facility-management.component';
import { CourtManagementComponent } from './court-management/court-management.component';
import { BookingOverviewComponent } from './booking-overview/booking-overview.component';


@NgModule({
  declarations: [
    OwnerDashboardComponent,
    FacilityManagementComponent,
    CourtManagementComponent,
    BookingOverviewComponent
  ],
  imports: [
    CommonModule,
    OwnerRoutingModule,
    SharedModule,
    ReactiveFormsModule
  ]
})
export class OwnerModule { }