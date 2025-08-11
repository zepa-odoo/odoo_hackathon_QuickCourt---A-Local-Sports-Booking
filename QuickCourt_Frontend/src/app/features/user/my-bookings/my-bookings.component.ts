import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-my-bookings',
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get('/bookings/my-bookings/').subscribe({
      next: (data) => {
        this.bookings = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data for development
        this.bookings = [
          { id: 1, status: 'Confirmed', date: '2025-09-15', time: '18:00', venue: { name: 'City Sports Arena', court: 'Badminton Court 1' }},
          { id: 2, status: 'Completed', date: '2025-08-10', time: '10:00', venue: { name: 'Greenfield Turf', court: 'Cricket Pitch A' }},
          { id: 3, status: 'Cancelled', date: '2025-08-05', time: '16:00', venue: { name: 'Racquet Club', court: 'Tennis Court 2' }}
        ];
      }
    });
  }
}