import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private get headers() {
    const token = this.authService.getToken();
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  getTopics(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/admin/topics`, this.headers);
  }

  createTopic(name: string, partitions: number = 1): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/topics`, { name, partitions }, this.headers);
  }

  deleteTopic(name: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/topics/${name}`, this.headers);
  }

  getConsumerGroups(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/admin/consumer-groups`, this.headers);
  }

  getConsumerLag(groupId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/admin/consumer-groups/${groupId}/lag`, this.headers);
  }

  getLiveMetrics(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/metrics/live`, this.headers);
  }

  simulateEvent(status: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/events/simulate`, { status }, this.headers);
  }
}
