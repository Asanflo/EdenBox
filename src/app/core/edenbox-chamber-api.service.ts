import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environnements/environnement';

@Injectable({ providedIn: 'root' })
export class ChamberApiService {
  private readonly BASE_URL = `${environment.esp32BaseUrl}/api`;

  constructor(private http: HttpClient) {}

  getStatus(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/status`);
  }

  /** Force l'état du ventilateur - bascule automatiquement en mode manuel côté ESP32 */
  setFan(state: boolean): Observable<any> {
    return this.http.post(`${this.BASE_URL}/relay/fan`, { state });
  }

  /** Bascule entre mode auto-régulation et mode manuel */
  setFanMode(auto: boolean): Observable<any> {
    return this.http.post(`${this.BASE_URL}/fan/mode`, { auto });
  }
}
