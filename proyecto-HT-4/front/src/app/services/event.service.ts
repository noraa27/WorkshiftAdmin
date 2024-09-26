// event.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private apiUrl = 'http://localhost:5000/api/eventos';

  constructor(private http: HttpClient) { }

  getEventos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addEvento(evento: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, evento);  // Envía el tipo de evento junto con los datos
  }
}
