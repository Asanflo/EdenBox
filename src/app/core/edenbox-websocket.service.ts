import { Injectable, OnDestroy } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Observable, Subject } from 'rxjs';
import { retry, share } from 'rxjs/operators';
import { environment } from '../environnements/environnement';
import { SensorData } from './edenbox.model';

@Injectable({ providedIn: 'root' })
export class WebsocketService implements OnDestroy {
  private socket$: WebSocketSubject<SensorData> | null = null;
  private sensorDataSubject = new Subject<SensorData>();

  /** Flux public à consommer par les composants */
  public sensorData$: Observable<SensorData> = this.sensorDataSubject.asObservable();

  connect(): void {
    if (this.socket$ && !this.socket$.closed) {
      return;
    }

    this.socket$ = webSocket<SensorData>({
      url: environment.esp32WsUrl,
      openObserver: {
        next: () => console.log('WebSocket connecté à l\'ESP32-S3'),
      },
      closeObserver: {
        next: () => console.log('WebSocket déconnecté'),
      },
    });

    this.socket$
      .pipe(
        retry({ delay: 3000 }), // reconnexion automatique toutes les 3s si coupure
        share()
      )
      .subscribe({
        next: (data) => this.sensorDataSubject.next(data),
        error: (err) => console.error('Erreur WebSocket :', err),
      });
  }

  disconnect(): void {
    this.socket$?.complete();
    this.socket$ = null;
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}
