import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-venues-page',
  templateUrl: './venues-page.component.html',
  styleUrls: ['./venues-page.component.css']
})
export class VenuesPageComponent implements OnInit {
  allVenues: any[] = [];
  filteredVenues: any[] = [];
  paginatedVenues: any[] = [];
  isLoading = true;

  // Filters
  searchTerm = '';
  sortBy = 'rating';
  allTags: string[] = [];
  selectedTags = new Set<string>();

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 0;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get('/venues/').subscribe({
      next: (data) => {
        this.allVenues = data;
        this.initializeFilters();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data
        this.allVenues = [
            { id: 1, name: 'City Sports Arena', address: 'Sector 16, Gandhinagar', rating: 4.8, starting_price: 500, tags: ['Badminton', 'Tennis'], photos: ['https://images.unsplash.com/photo-1560089023-a2d04a64f4b2'] },
            { id: 2, name: 'Greenfield Turf', address: 'Kudasan, Gandhinagar', rating: 4.5, starting_price: 1200, tags: ['Cricket', 'Football'], photos: ['https://images.unsplash.com/photo-1593341646647-75b341c5a7a4'] },
            { id: 3, name: 'Racquet Club', address: 'Infocity, Gandhinagar', rating: 4.6, starting_price: 400, tags: ['Tennis'], photos: ['https://images.unsplash.com/photo-1559132641-6366878b27f1'] },
            { id: 4, name: 'The Dugout', address: 'Sargasan, Gandhinagar', rating: 4.2, starting_price: 1000, tags: ['Cricket'], photos: ['https://images.unsplash.com/photo-1526201399799-563364931a23'] },
            { id: 5, name: 'Hoops Heaven', address: 'Sector 21, Gandhinagar', rating: 4.9, starting_price: 800, tags: ['Basketball'], photos: ['https://images.unsplash.com/photo-1546519638-68e109498ffc'] },
            { id: 6, name: 'Smash Zone', address: 'GIFT City, Gandhinagar', rating: 4.4, starting_price: 600, tags: ['Badminton'], photos: ['https://images.unsplash.com/photo-1521587524338-45403063f898'] },
            { id: 7, name: 'Goal Getters', address: 'Koba, Gandhinagar', rating: 4.3, starting_price: 1500, tags: ['Football'], photos: ['https://images.unsplash.com/photo-1552667466-07770ae110d0'] }
        ];
        this.initializeFilters();
        this.applyFilters();
      }
    });
  }

  initializeFilters(): void {
    const tags = new Set<string>();
    this.allVenues.forEach(v => v.tags.forEach((tag: string) => tags.add(tag)));
    this.allTags = [...tags].sort();
  }

  toggleTag(tag: string): void {
    if (this.selectedTags.has(tag)) {
      this.selectedTags.delete(tag);
    } else {
      this.selectedTags.add(tag);
    }
    this.applyFilters();
  }

  applyFilters(): void {
    let venues = [...this.allVenues];

    // Search filter
    if (this.searchTerm) {
      venues = venues.filter(v => v.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }

    // Tag filter (Corrected Logic)
    if (this.selectedTags.size > 0) {
      venues = venues.filter(v => [...this.selectedTags].every(tag => v.tags.includes(tag)));
    }

    // Sort filter
    if (this.sortBy === 'rating') {
      venues.sort((a, b) => b.rating - a.rating);
    } else if (this.sortBy === 'price_asc') {
      venues.sort((a, b) => a.starting_price - b.starting_price);
    } else if (this.sortBy === 'price_desc') {
      venues.sort((a, b) => b.starting_price - a.starting_price);
    }

    this.filteredVenues = venues;
    this.totalPages = Math.ceil(this.filteredVenues.length / this.itemsPerPage);
    this.changePage(1);
  }

  changePage(page: number): void {
    if (page < 1 || (page > this.totalPages && this.totalPages > 0)) return;
    this.currentPage = page;
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedVenues = this.filteredVenues.slice(startIndex, endIndex);
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}