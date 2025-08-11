import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-venues-page',
  templateUrl: './venues-page.component.html',
  styleUrls: ['./venues-page.component.css']
})
export class VenuesPageComponent implements OnInit {
  venues: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get('/venues/').subscribe({
      next: (data) => {
        this.venues = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.venues = [
          { id: 1, name: 'City Sports Arena', address: 'Sector 16, Gandhinagar', rating: 4.8, starting_price: 500, photos: ['https://images.unsplash.com/photo-1560089023-a2d04a64f4b2'] },
          { id: 2, name: 'Greenfield Turf', address: 'Kudasan, Gandhinagar', rating: 4.5, starting_price: 1200, photos: ['https://images.unsplash.com/photo-1593341646647-75b341c5a7a4'] },
          { id: 3, name: 'Racquet Club', address: 'Infocity, Gandhinagar', rating: 4.6, starting_price: 400, photos: ['https://images.unsplash.com/photo-1559132641-6366878b27f1'] },
          { id: 4, name: 'The Dugout', address: 'Sargasan, Gandhinagar', rating: 4.2, starting_price: 1000, photos: ['https://images.unsplash.com/photo-1526201399799-563364931a23'] }
        ];
      }
    });
  }
}