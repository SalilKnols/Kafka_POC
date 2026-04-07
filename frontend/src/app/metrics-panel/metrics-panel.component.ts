import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-metrics-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="panel">
      <h2>Live Metrics</h2>
      <div class="metrics-grid">
        <div class="metric-card">
          <span class="label">Total</span>
          <span class="value">{{ metrics?.TOTAL || 0 }}</span>
        </div>
        <div class="metric-card success">
          <span class="label">Success</span>
          <span class="value">{{ metrics?.SUCCESS || 0 }}</span>
        </div>
        <div class="metric-card error">
          <span class="label">Failed</span>
          <span class="value">{{ metrics?.FAILURE || 0 }}</span>
        </div>
      </div>
      
      <h3 class="mt-4">Consumer Lag</h3>
      <table class="lag-table" *ngIf="lagKeys.length > 0; else noLag">
        <thead>
          <tr>
            <th>Partition</th>
            <th>Lag</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let key of lagKeys">
            <td>{{ key }}</td>
            <td [ngClass]="{'high-lag': lagData[key] > 0}">{{ lagData[key] }}</td>
          </tr>
        </tbody>
      </table>
      <ng-template #noLag><p class="text-muted">No lag data available</p></ng-template>
    </div>
  `,
  styles: [`
    .panel { background: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5); }
    h2, h3 { margin-top: 0; font-size: 1.25rem; margin-bottom: 1rem; font-weight: 600; border-bottom: 1px solid #334155; padding-bottom: 0.5rem; }
    h3 { font-size: 1.1rem; margin-top: 1.5rem; }
    .metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .metric-card { background: #0f172a; padding: 1.5rem; border-radius: 8px; text-align: center; border-top: 3px solid #3b82f6; }
    .metric-card.success { border-top-color: #10b981; }
    .metric-card.error { border-top-color: #ef4444; }
    .label { display: block; color: #94a3b8; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
    .value { display: block; font-size: 2rem; font-weight: 700; }
    .lag-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    .lag-table th, .lag-table td { text-align: left; padding: 0.75rem; border-bottom: 1px solid #334155; }
    .high-lag { color: #ef4444; font-weight: bold; }
    .text-muted { color: #94a3b8; }
    .mt-4 { margin-top: 1.5rem; }
  `]
})
export class MetricsPanelComponent implements OnInit, OnDestroy {
  metrics: any = {};
  lagData: any = {};
  lagKeys: string[] = [];
  pollingSub!: Subscription;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.pollData();
    this.pollingSub = interval(2000).subscribe(() => this.pollData());
  }

  pollData() {
    this.apiService.getLiveMetrics().subscribe(data => this.metrics = data);
    
    this.apiService.getConsumerGroups().subscribe(groups => {
      // Find events group
      const eventsGroup = groups.find(g => g.includes('events-group'));
      if (eventsGroup) {
        this.apiService.getConsumerLag(eventsGroup).subscribe(lag => {
          this.lagData = lag;
          this.lagKeys = Object.keys(lag);
        });
      }
    });
  }

  ngOnDestroy() {
    if (this.pollingSub) this.pollingSub.unsubscribe();
  }
}
