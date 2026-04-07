import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-simulation-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="panel">
      <h2>Traffic Simulator</h2>
      <p class="description">Generate events to test Kafka streams and metrics.</p>
      <div class="btn-group">
        <button class="success-btn" (click)="simulate('SUCCESS')">Trigger Success Event</button>
        <button class="error-btn" (click)="simulate('FAILURE')">Trigger Failure Event (DLQ)</button>
      </div>
    </div>
  `,
  styles: [`
    .panel { background: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5); }
    h2 { margin-top: 0; font-size: 1.25rem; font-weight: 600; border-bottom: 1px solid #334155; padding-bottom: 0.5rem; }
    .description { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1.5rem; }
    .btn-group { display: flex; flex-direction: column; gap: 1rem; }
    button { padding: 0.75rem; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; color: white; transition: opacity 0.2s; }
    button:hover { opacity: 0.9; }
    .success-btn { background: #10b981; }
    .error-btn { background: #ef4444; }
  `]
})
export class SimulationPanelComponent {
  constructor(private apiService: ApiService) {}

  simulate(status: string) {
    this.apiService.simulateEvent(status).subscribe();
  }
}
