import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-owner-dashboard',
  templateUrl: './owner-dashboard.component.html',
  styleUrls: ['./owner-dashboard.component.css']
})
export class OwnerDashboardComponent implements OnInit {
  stats: any = {};
  isLoading = true;

  public lineChartData: ChartConfiguration['data'] = {
    datasets: [],
    labels: []
  };
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };
  public lineChartType: ChartType = 'line';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get('/owner/dashboard/').subscribe({
      next: (data) => {
        this.stats = data.stats;
        this.lineChartData = data.chartData;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        // Mock data for development
        this.stats = {
          totalBookings: 125,
          totalEarnings: 85000,
          activeCourts: 8
        };
        this.lineChartData = {
          labels: ['January', 'February', 'March', 'April', 'May', 'June'],
          datasets: [
            {
              data: [65, 59, 80, 81, 56, 95],
              label: 'Monthly Bookings',
              fill: true,
              tension: 0.5,
              borderColor: 'black',
              backgroundColor: 'rgba(102, 126, 234, 0.3)'
            }
          ]
        };
      }
    });
  }
}