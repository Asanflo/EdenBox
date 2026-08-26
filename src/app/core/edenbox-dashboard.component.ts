import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { WebsocketService } from './edenbox-websocket.service';
import { ChamberApiService } from './edenbox-chamber-api.service';
import { SensorData } from './edenbox.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: 'edenbox-dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  data: SensorData | null = null;

  constructor(
    private ws: WebsocketService,
    private api: ChamberApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    console.log('🚀 Dashboard initialisé');

    this.ws.connect();

    this.ws.sensorData$.subscribe({
      next: (d) => {
        this.data = d;
        this.cdr.detectChanges();
      }
    });
  }

  toggleFan(newState: boolean): void {

    this.api.setFan(newState).subscribe({
      next: (response) => {
      },
      error: (error) => {
      }
    });

  }

  toggleAutoMode(auto: boolean): void {

    this.api.setFanMode(auto).subscribe({
      next: (response) => {
        console.log('Mode ventilateur :', response);
      },
      error: (error) => {
        console.error('Erreur mode ventilateur :', error);
      }
    });

  }
}
