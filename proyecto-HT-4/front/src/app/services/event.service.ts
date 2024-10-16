// services/event.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HolidayRequest } from '../models/holiday-request.model';
import { ChangeWksRequest } from '../models/change-wks-request.model';
//import { HolidayRequestService } from './holiday_request.service';
//import { ChangeWKSRequestService } from './change_wks_request.service';
import { HttpClientModule } from '@angular/common/http'; // Asegúrate de importar HttpClientModule

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private holidayRequestService: HolidayRequestService, private changeRequestService: ChangeWKSRequestService) { }

  // Método para obtener solicitudes de vacaciones
  getHolidayRequests(): Observable<any> {
    const requests: HolidayRequest[] = [
      new HolidayRequest(1, 'John Doe', new Date('2024-10-15'), new Date('2024-10-20'), 'ACCEPTED'),
      new HolidayRequest(2, 'Jane Smith', new Date('2024-11-01'), new Date('2024-11-05'), 'REJECTED')
    ];
    return this.holidayRequestService.listHolidayRequestByStatusAndUser('APPROVED',sessionStorage.getItem('username'))
    //return of(requests);
  }

  // Método para obtener solicitudes de cambio de turno
  getChangeWksRequests(): Observable<any> {
    const requests: ChangeWksRequest[] = [
      new ChangeWksRequest(1, 'John Doe', new Date('2024-10-12'), new Date('2024-10-13'), 'ACCEPTED'),
      new ChangeWksRequest(2, 'Jane Smith', new Date('2024-10-18'), new Date('2024-10-19'), 'REJECTED')
    ];
    return of(requests);
  }
}
