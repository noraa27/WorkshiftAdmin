import { Component , signal, ChangeDetectorRef, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, DateSelectArg, EventClickArg, EventApi, EventInput } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { INITIAL_EVENTS, createEventId } from './event-utils';
//import { EventService } from '../services/event.service';
import { HolidayRequestService } from '../services/holiday_request.service';
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import {} from '@angular/common/http';  // Importa HttpClientModule
import { ChangeWKSRequest } from '../models/change-wks-request.model';
import { HolidayRequest } from '../models/holiday-request.model';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule, HttpClientModule],
  providers: [ChangeWKSRequestService, HolidayRequestService],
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

  constructor(private holidayRequestService: HolidayRequestService, private changeRequestService: ChangeWKSRequestService, private cdr: ChangeDetectorRef) {}

   //calendarOptions: CalendarOptions;
   events: EventInput[] = [];  // Aquí almacenaremos los eventos del calendario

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
    height: 'auto',  // Esto asegura que el calendario ajuste su altura automáticamente
    contentHeight: 'auto',
    expandRows: true,  // Esto ayuda a llenar el espacio vertical si es necesario
    //initialEvents: INITIAL_EVENTS, // alternatively, use the `events` setting to fetch from a feed
    weekends: true,
    editable: false,
    selectable: false,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    events: [],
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
    this.cdr.detectChanges(); // workaround for pressionChangedAfterItHasBeenCheckedError
  }

loadEvents() {
    // Obtener solicitudes de vacaciones
    this.holidayRequestService.listHolidayRequestByStatusAndUser('APPROVED',sessionStorage.getItem('username')).subscribe((holidays: HolidayRequest[]) => {
      holidays.forEach((holiday) => {
        this.events.push({
          id: holiday.id.toString(),
          title: 'Vacaciones',
          start: new Date(holiday.start_time).toISOString().split('T')[0],
          end: new Date(holiday.end_time).toISOString().split('T')[0],
          allDay: true
        });
      });

      // Actualizar las opciones del calendario después de obtener las vacaciones
      //this.updateCalendarOptions();
    });

    // Obtener solicitudes de cambio de turno
    this.changeRequestService.listChangeWKSRequestByStatusAndUser('APPROVED',sessionStorage.getItem('username')).subscribe((shifts: ChangeWKSRequest[]) => {
      shifts.forEach((shift) => {
        this.events.push({
          id: shift.id.toString(),
          title: 'Turno',
          start: new Date(shift.date).toISOString().split('T')[0],
          allDay: true
        });
      });
      // Actualizar las opciones del calendario después de obtener los cambios de turno
      this.updateCalendarOptions();
    });
   console.log('Eventos para el calendario:', this.events); // Verifica los eventos antes de asignar

    // Llama a detectChanges
    this.cdr.detectChanges();
  }

  updateCalendarOptions() {
    // Usar el API de Signals para actualizar los eventos
    this.calendarOptions.update((currentOptions) => ({
      ...currentOptions,
      events: this.events  // Asigna los eventos cargados
    }));
  }

/*
  calendarOptions() {
    return {
      initialView: 'dayGridMonth',
      events: this.events,  // Aquí asignas los eventos cargados
      height: '100%', // Ajusta según sea necesario
      contentHeight: 'auto',
      expandRows: true
    };
  }
*/

}
