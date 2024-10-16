import { Component , signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, DateSelectArg, EventClickArg, EventApi } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { INITIAL_EVENTS, createEventId } from './event-utils';
//import { EventService } from '../services/event.service';
import { HolidayRequestService } from '../services/holiday_request.service';
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import { HttpClientModule } from '@angular/common/http';  // Importa HttpClientModule


@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule, HttpClientModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent{
/*
  calendarOptions: CalendarOptions = {
      plugins: [dayGridPlugin], // Asegúrate de registrar el plugin aquí
      initialView: 'dayGridMonth',
      events: [],  // Se cargará desde la API Flask
      editable: true, // Permite mover y editar eventos
      selectable: true // Permite seleccionar fechas
  };
  */

  constructor(private holidayRequestService: HolidayRequestService, private changeRequestService: ChangeWKSRequestService, private changeDetector: ChangeDetectorRef) {}

    ngOnInit(): void {
      // Cargar las solicitudes de vacaciones y cambio de turno
      this.loadEvents();
    }

  calendarVisible = signal(true);
  calendarOptions = signal<CalendarOptions>({
    plugins: [
      interactionPlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin,
    ],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    initialView: 'dayGridMonth',
    initialEvents: INITIAL_EVENTS, // alternatively, use the `events` setting to fetch from a feed
    weekends: true,
    editable: false,
    selectable: false,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    //eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this)
    //you can update a remote database when these fire:
    //eventAdd:
    //eventChange:
    //eventRemove:

  });


  currentEvents = signal<EventApi[]>([]);

  handleCalendarToggle() {
    this.calendarVisible.update((bool) => !bool);
  }

  handleWeekendsToggle() {
    this.calendarOptions.update((options) => ({
      ...options,
      weekends: !options.weekends,
    }));
  }

  handleDateSelect(selectInfo: DateSelectArg) {
    const title = prompt('Please enter a new title for your event');
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect(); // clear date selection

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay
      });
    }
  }

  handleEventClick(clickInfo: EventClickArg) {
    if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
      clickInfo.event.remove();
    }
  }

  handleEvents(events: EventApi[]) {
    this.currentEvents.set(events);
    this.changeDetector.detectChanges(); // workaround for pressionChangedAfterItHasBeenCheckedError
  }

     loadEvents(): void {
       // Inicializamos un array de eventos para el calendario
       let calendarEvents: any[] = [];

       // Obtener solicitudes de vacaciones y convertirlas en eventos de FullCalendar
        this.holidayRequestService.listHolidayRequestByStatusAndUser('APPROVED',sessionStorage.getItem('username')).subscribe(holidayRequests => {
         holidayRequests.forEach(request => {
           calendarEvents.push({
             title: `Vacaciones: ${request}`,
             //start: request.startDate,
             //end: request.endDate,
             backgroundColor: '#28a745', // Verde para vacaciones
             borderColor: '#28a745',
             allDay: true
           });
         });

         // Obtener solicitudes de cambio de turno y convertirlas en eventos
         this.changeRequestService.listChangeWKSRequestByStatusAndUser('APPROVED',sessionStorage.getItem('username')).subscribe(changeRequests => {
           changeRequests.forEach(request => {
             calendarEvents.push({
               title: `Cambio de turno: ${request}`,
               //start: request,
               //end: request,
               backgroundColor: '#007bff', // Azul para cambios de turno
               borderColor: '#007bff',
               allDay: true
             });
           });

           // Usar 'update()' para actualizar el valor de la señal
           this.calendarOptions.update((options) => ({
             ...options,
             events: calendarEvents // Aquí actualizamos los eventos
           }));
         });
       });
     }

}
