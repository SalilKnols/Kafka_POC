import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-box">
        <h2>Admin Dashboard</h2>
        <p>Sign in to manage Kafka cluster</p>
        <div class="input-group">
          <input type="text" [(ngModel)]="username" placeholder="Username" />
        </div>
        <div class="input-group">
          <input type="password" [(ngModel)]="password" placeholder="Password" />
        </div>
        <button (click)="login()">Sign In</button>
        <p *ngIf="error" class="error">{{error}}</p>
      </div>
    </div>
  `,
  styles: [`
    .login-container { display: flex; justify-content: center; align-items: center; height: 100vh; background: #0f172a; color: white; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .login-box { background: #1e293b; padding: 2.5rem; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); width: 350px; text-align: center; }
    h2 { margin-top: 0; font-size: 1.5rem; }
    p { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1.5rem;}
    .input-group { margin-bottom: 1rem; }
    input { width: 100%; padding: 0.75rem; border: 1px solid #334155; border-radius: 6px; background: #0f172a; color: white; box-sizing: border-box; }
    input:focus { outline: none; border-color: #3b82f6; }
    button { width: 100%; padding: 0.75rem; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: background 0.2s; }
    button:hover { background: #2563eb; }
    .error { color: #ef4444; margin-top: 1rem; }
  `]
})
export class LoginComponent {
  username = 'admin'; // Pre-filled for POC ease
  password = 'admin123';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => this.error = 'Invalid credentials'
    });
  }
}
