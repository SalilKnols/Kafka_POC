import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styles: [`
    :host { display: block; width: 100vw; height: 100vh; margin: 0; padding: 0; background: #0f172a; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #fff;}
  `]
})
export class AppComponent {}
