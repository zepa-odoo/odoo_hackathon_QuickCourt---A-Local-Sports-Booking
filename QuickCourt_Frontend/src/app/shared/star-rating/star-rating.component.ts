import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css']
})
export class StarRatingComponent implements OnChanges {
  @Input() rating: number = 0;
  stars: boolean[] = Array(5).fill(false);

  ngOnChanges(): void {
    const fullStars = Math.floor(this.rating);
    this.stars = this.stars.map((_, i) => i < fullStars);
  }
}