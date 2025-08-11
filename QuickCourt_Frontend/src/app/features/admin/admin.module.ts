import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { FacilityApprovalComponent } from './facility-approval/facility-approval.component';
import { UserManagementComponent } from './user-management/user-management.component';


@NgModule({
  declarations: [
    AdminDashboardComponent,
    FacilityApprovalComponent,
    UserManagementComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule
  ]
})
export class AdminModule { }