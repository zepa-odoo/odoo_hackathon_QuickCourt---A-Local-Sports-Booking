import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-court-management',
  templateUrl: './court-management.component.html',
  styleUrls: ['./court-management.component.css']
})
export class CourtManagementComponent implements OnInit {
  courts: any[] = [];
  courtForm: FormGroup;
  isLoading = true;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {
    this.courtForm = this.fb.group({
      name: ['', Validators.required],
      sport: ['', Validators.required],
      price_per_hour: ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadCourts();
  }

  loadCourts(): void {
    this.isLoading = true;
    this.apiService.get('/owner/courts/').subscribe({
      next: (data) => {
        this.courts = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data for development
        this.courts = [
          { id: 101, name: 'Badminton Court 1', sport: 'Badminton', price_per_hour: 450 },
          { id: 102, name: 'Badminton Court 2', sport: 'Badminton', price_per_hour: 450 },
          { id: 201, name: 'Cricket Turf', sport: 'Cricket', price_per_hour: 1500 }
        ];
      }
    });
  }

  addCourt(): void {
    if (this.courtForm.invalid) {
      this.notificationService.showWarning('Please fill out the new court form completely.');
      return;
    }
    this.apiService.post('/owner/courts/', this.courtForm.value).subscribe({
      next: (newCourt) => {
        this.courts.push(newCourt);
        this.courtForm.reset();
        this.notificationService.showSuccess('Court added successfully!');
      },
      error: (err) => {
        this.notificationService.showError('Failed to add court.');
        console.error(err);
      }
    });
  }
}