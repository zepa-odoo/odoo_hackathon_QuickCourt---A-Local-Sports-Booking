import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-facility-approval',
  templateUrl: './facility-approval.component.html',
  styleUrls: ['./facility-approval.component.css']
})
export class FacilityApprovalComponent implements OnInit {
  pendingFacilities: any[] = [];
  isLoading = true;

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadFacilities();
  }

  loadFacilities(): void {
    this.isLoading = true;
    this.apiService.get('/admin/pending-facilities/').subscribe({
      next: (data) => {
        this.pendingFacilities = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data for development
        this.pendingFacilities = [
          { id: 4, name: 'The Power Play', owner: { name: 'Vikram Singh' }, submitted_at: '2025-08-11T10:00:00Z' },
          { id: 5, name: 'Smash Zone', owner: { name: 'Aditi Rao' }, submitted_at: '2025-08-10T14:30:00Z' }
        ];
      }
    });
  }

  handleApproval(facilityId: number, isApproved: boolean): void {
    const action = isApproved ? 'approve' : 'reject';
    this.apiService.post(`/admin/facilities/${facilityId}/${action}/`, {}).subscribe({
      next: () => {
        this.pendingFacilities = this.pendingFacilities.filter(f => f.id !== facilityId);
        this.notificationService.showSuccess(`Facility has been successfully ${action}d.`);
      },
      error: (err) => {
        this.notificationService.showError(`Failed to ${action} the facility.`);
        console.error(err);
      }
    });
  }
}