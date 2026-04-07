import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-topics-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="panel">
      <h2>Topics Management</h2>
      <div class="topics-list">
        <div *ngFor="let topic of topics" class="topic-item">
          <span>{{ topic }}</span>
          <button class="delete-btn" (click)="deleteTopic(topic)">Delete</button>
        </div>
      </div>
      <div class="add-topic">
        <input [(ngModel)]="newTopicName" placeholder="New topic name" />
        <button class="create-btn" (click)="createTopic()">Create</button>
      </div>
    </div>
  `,
  styles: [`
    .panel { background: #1e293b; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5); }
    h2 { margin-top: 0; font-size: 1.25rem; margin-bottom: 1rem; border-bottom: 1px solid #334155; padding-bottom: 0.5rem; }
    .topics-list { margin-bottom: 1rem; max-height: 200px; overflow-y: auto; }
    .topic-item { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #334155; }
    .delete-btn { background: #ef4444; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer; }
    .delete-btn:hover { background: #dc2626; }
    .add-topic { display: flex; gap: 0.5rem; }
    input { flex: 1; padding: 0.5rem; background: #0f172a; border: 1px solid #334155; color: white; border-radius: 4px; }
    .create-btn { background: #10b981; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; }
    .create-btn:hover { background: #059669; }
  `]
})
export class TopicsPanelComponent implements OnInit {
  topics: string[] = [];
  newTopicName = '';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadTopics();
  }

  loadTopics() {
    this.apiService.getTopics().subscribe(res => this.topics = res);
  }

  createTopic() {
    if (this.newTopicName) {
      this.apiService.createTopic(this.newTopicName).subscribe(() => {
        this.newTopicName = '';
        this.loadTopics();
      });
    }
  }

  deleteTopic(name: string) {
    this.apiService.deleteTopic(name).subscribe(() => this.loadTopics());
  }
}
