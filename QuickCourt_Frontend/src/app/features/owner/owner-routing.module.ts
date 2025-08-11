import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OwnerDashboardComponent } from './owner-dashboard/owner-dashboard.component';
import { FacilityManagementComponent } from './facility-management/facility-management.component';
import { CourtManagementComponent } from './court-management/court-management.component';
import { BookingOverviewComponent } from './booking-overview/booking-overview.component';

const routes: Routes = [
  { path: 'dashboard', component: OwnerDashboardComponent },
  { path: 'facility', component: FacilityManagementComponent },
  { path: 'courts', component: CourtManagementComponent },
  { path: 'bookings', component: BookingOverviewComponent }, // <-- Add this route
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OwnerRoutingModule { }