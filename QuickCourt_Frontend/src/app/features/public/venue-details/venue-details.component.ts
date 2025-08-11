import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-venue-details',
  templateUrl: './venue-details.component.html',
  styleUrls: ['./venue-details.component.css']
})
export class VenueDetailsComponent implements OnInit {
  venue: any;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    const venueId = this.route.snapshot.paramMap.get('id');
    if (venueId) {
      this.apiService.get(`/venues/${venueId}/`).subscribe({
        next: (data) => {
          this.venue = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
          this.venue = {
            id: venueId,
            name: 'Mock Sports Arena',
            address: 'Mock Location, Gandhinagar',
            rating: 4.7,
            description: 'This is a detailed description for our mock sports venue. It has top-of-the-line facilities and is open 24/7 for all your sporting needs.',
            photos: ['https://images.unsplash.com/photo-1560089023-a2d04a64f4b2'],
            amenities: ['Parking', 'Showers', 'Cafe', 'First Aid'],
            courts: [
              { id: 101, name: 'Badminton Court 1', sport: 'Badminton', price_per_hour: 450 },
              { id: 102, name: 'Badminton Court 2', sport: 'Badminton', price_per_hour: 450 },
              { id: 201, name: 'Cricket Turf', sport: 'Cricket', price_per_hour: 1500 }
            ]
          };
        }
      });
    }
  }

  handleBooking(courtId: number): void {
    if (this.authService.isAuthenticated) {
      this.notificationService.showSuccess(`Proceeding to book court ID: ${courtId}.`);

    } else {
      this.notificationService.showWarning('You must be logged in to book a venue.');
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
    }
  }
}