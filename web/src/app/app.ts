import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HealthService } from './health.service';
import { inject } from '@angular/core';
@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private healthService = inject(HealthService);
  status = signal('loading...')

  constructor(){
    this.healthService.getHealth().subscribe({
      next:(res) =>this.status.set(res.status),
      error :()=>this.status.set('API is not reachable.')
    })
  }


}
