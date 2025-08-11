import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-booking-overview',
  templateUrl: './booking-overview.component.html',
  styleUrls: ['./booking-overview.component.css']
})
export class BookingOverviewComponent implements OnInit {
  bookings: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get('/owner/bookings/').subscribe({
      next: (data) => {
        this.bookings = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.bookings = [
          { id: 1, user: { name: 'Rohan Sharma' }, court: { name: 'Badminton Court 1'}, date: '2025-09-15', time: '18:00', status: 'Confirmed' },
          { id: 2, user: { name: 'Priya Mehta' }, court: { name: 'Cricket Turf'}, date: '2025-09-14', time: '10:00', status: 'Confirmed' },
          { id: 3, user: { name: 'Anjali Desai' }, court: { name: 'Tennis Court 2'}, date: '2025-08-10', time: '16:00', status: 'Completed' }
        ];
      }
    });
  }
}