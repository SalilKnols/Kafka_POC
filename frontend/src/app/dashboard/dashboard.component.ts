import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopicsPanelComponent } from '../topics-panel/topics-panel.component';
import { MetricsPanelComponent } from '../metrics-panel/metrics-panel.component';
import { SimulationPanelComponent } from '../simulation-panel/simulation-panel.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TopicsPanelComponent, MetricsPanelComponent, SimulationPanelComponent],
  template: `
    <div class="dashboard-layout">
      <header class="header">
        <h1>Kafka Admin Dashboard</h1>
      </header>
      <main class="content">
        <div class="left-column">
          <app-topics-panel></app-topics-panel>
          <app-simulation-panel></app-simulation-panel>
        </div>
        <div class="right-column">
          <app-metrics-panel></app-metrics-panel>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-layout { display: flex; flex-direction: column; height: 100vh; background: #0f172a; color: white; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .header { padding: 1.5rem; background: #1e293b; border-bottom: 1px solid #334155; }
    h1 { margin: 0; font-size: 1.5rem; font-weight: 600; }
    .content { display: flex; flex: 1; padding: 2rem; gap: 2rem; overflow: auto; }
    .left-column { flex: 1; display: flex; flex-direction: column; gap: 2rem; }
    .right-column { flex: 2; display: flex; flex-direction: column; gap: 2rem; }
  `]
})
export class DashboardComponent {}
