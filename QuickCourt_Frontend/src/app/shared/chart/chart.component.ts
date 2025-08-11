import { Component, Input } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent {
  @Input() data: ChartConfiguration['data'] = { datasets: [], labels: [] };
  @Input() options: ChartConfiguration['options'] = {};
  @Input() type: ChartType = 'line';
}