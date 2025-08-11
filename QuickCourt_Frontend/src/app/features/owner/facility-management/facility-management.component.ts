import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-facility-management',
  templateUrl: './facility-management.component.html',
  styleUrls: ['./facility-management.component.css']
})
export class FacilityManagementComponent implements OnInit {
  facilityForm: FormGroup;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {
    this.facilityForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.apiService.get('/owner/facility/').subscribe({
      next: (data) => {
        this.facilityForm.patchValue(data);
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data for development
        this.facilityForm.patchValue({
          name: 'City Sports Arena',
          description: 'A premier sports facility in the heart of the city, offering top-notch courts and amenities for all sports enthusiasts.',
          address: 'Sector 16, Gandhinagar, Gujarat'
        });
      }
    });
  }

  onSubmit(): void {
    if (this.facilityForm.invalid) {
      this.notificationService.showWarning('Please fill in all required fields.');
      return;
    }
    this.isLoading = true;
    this.apiService.put('/owner/facility/', this.facilityForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.notificationService.showSuccess('Facility details updated successfully!');
      },
      error: (err) => {
        this.isLoading = false;
        this.notificationService.showError('Failed to update details.');
        console.error(err);
      }
    });
  }
}