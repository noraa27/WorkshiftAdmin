import { Component , signal, ChangeDetectorRef, WritableSignal, ViewChild, AfterViewInit } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, DateSelectArg, EventClickArg, EventApi, EventInput } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { HolidayRequestService } from '../services/holiday_request.service';
import { HolidaysService } from '../services/holidays.service';
import { ChangeWKSRequestService } from '../services/change_wks_request.service';
import { WorkshiftService } from '../services/workshift.service';
import { ChangeWKSRequest } from '../models/change_wks';
import { HolidayRequest } from '../models/holiday-request.model';
import { Workshift } from '../models/workshift';
import { Holiday } from '../models/holiday';
import { UserWorkshift } from './../models/user_workshift';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { UsersService } from '../services/users.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { TeamsService } from '../services/team.service';
import { Team } from '../models/team';
import { Location } from '@angular/common';
import { ModalSelectionTeamComponent } from '../modal-selection-team/modal-selection-team.component';
import { ToastrService } from 'ngx-toastr';
import  { ShiftDetailsComponent } from '../shift-details/shift-details.component';
import  { VacationDetailsComponent } from '../vacation-details/vacation-details.component';
import { forkJoin } from 'rxjs';
import { tap, switchMap } from 'rxjs/operators';
import { FullCalendarComponent } from '@fullcalendar/angular';  // Importar FullCalendarComponent
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule, HttpClientModule, CommonModule],
  providers: [HolidayRequestService, HolidaysService, ChangeWKSRequestService, WorkshiftService, provideNativeDateAdapter(), UsersService, TeamsService],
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

  constructor(
               private cdr: ChangeDetectorRef,
               private workshiftService: WorkshiftService,
               private holidayService: HolidaysService,
               private router: Router,
               private dialog: MatDialog,
               private activateRoute: ActivatedRoute,
               private teamService: TeamsService,
               private location: Location,
               private userService: UsersService,
               private toastr: ToastrService,
               ) {}

   //calendarOptions: CalendarOptions;
   events: EventInput[] = [];  // Aquí almacenaremos los eventos del calendario

    isLoading = true;  // Indicador de carga

     workshiftTypes: Workshift[] = [];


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
    //dayMaxEvents: true,
    //select: this.handleDateSelect.bind(this),
    events: this.events,
    //eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this),
    eventClick: this.handleEventClick.bind(this), // Llama a la función que manejará el clic en el evento
    //you can update a remote database when these fire:
    //eventAdd:
    //eventChange:
    //eventRemove:
    eventDidMount: (info) => {
        let color = '#6c757d';  // Default color

        if (info.event.title === 'Vacaciones') {
          color = '#90EE90';
        } else {
          color = '#AFEEEE';
        }

        // Apply the color to the event element and force it with !important
        info.el.style.setProperty('background-color', color, 'important');
        info.el.style.setProperty('color', 'white', 'important');  // Set the text color to white with !important
    },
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


   handleEventClick(info: any) {
        const event = info.event;

        // Verifica el título para identificar el tipo de evento
        switch (event.title) {
          case 'Vacaciones':
             const startDate = new Date(event.start);
             let endDate = new Date(event.end);
             let today = new Date();
             endDate.setDate(endDate.getDate() - 1); // Restar un día
             const optionsDate: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
             const formattedStartDate = startDate.toLocaleDateString('es-ES', optionsDate); // Format as "Mon, 28 Oct 2024"
             const formattedEndDate = endDate.toLocaleDateString('es-ES', optionsDate); // Format as "Mon, 28 Oct 2024"
             console.log("formattred ", formattedStartDate, formattedEndDate);
             this.isLoading = true;
             const dialogRefHoliday = this.dialog.open(VacationDetailsComponent, {
                     data: { event: event, startDate: formattedStartDate, endDate: formattedEndDate },
                     panelClass: 'small-dialog-container'  // Aplica la clase con las dimensiones reducidas
             });
            dialogRefHoliday.afterClosed().subscribe(result => {
               if (result && result.success===true) {
                  console.log("reloading events...")
                  //this.loadEvents(); // Recargar los eventos solo si la respuesta es exitosa
                  window.location.reload()

                }
                //this.isLoading = false;
                this.cdr.detectChanges();  // Forzar la detección de cambios si es necesario
                //console.log(this.events);
            });
            break;

          default:
            const eventDate = info.event;
            console.log("event.date ",event, " ", event.start);
            const date = new Date(event.start);
            const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
            const formattedDate = date.toLocaleDateString('es-ES', options); // Format as "Mon, 28 Oct 2024"
            const dialogRefShift = this.dialog.open(ShiftDetailsComponent, {
                    data: { event: event, date: formattedDate },
                    panelClass: 'small-dialog-container'  // Aplica la clase con las dimensiones reducidas
            });
            dialogRefShift.afterClosed().subscribe(result => {
              if (result && result.success===true) {
                console.log("reloading events...")
                //this.loadEvents(); // Recargar los eventos solo si la respuesta es exitosa
                window.location.reload();
              }
              //this.isLoading = false;
              this.cdr.detectChanges();  // Forzar la detección de cambios si es necesario
              //console.log(this.events);
            });
            break;
            /*
            // Redirige o maneja el evento como un turno
            const eventDate = info.event;
            console.log("event.date ",event, " ", event.start);
            const date = new Date(event.start);
            const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
            const formattedDate = date.toLocaleDateString('es-ES', options); // Format as "Mon, 28 Oct 2024"
            this.router.navigate(['/shift-details', event.id, formattedDate]);
            break;
            */
        }
      }

  handleEvents(events: EventApi[]) {
    this.currentEvents.set(events);
    this.cdr.detectChanges(); // workaround for pressionChangedAfterItHasBeenCheckedError
  }


  loadEvents() {
    this.isLoading = true;
    this.events = [];  // Limpiar eventos actuales

    // Obtener el ID del usuario logado
    let userId = Number(sessionStorage.getItem('user_id'));
    console.log("USER ID:", userId);

    // Función para ajustar la fecha a UTC y evitar la zona horaria
    const adjustToUTC = (date: Date) => {
      const localDate = new Date(date);
      localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());  // Ajustar al UTC
      return localDate.toISOString().split('T')[0];  // Retornar la fecha en formato YYYY-MM-DD
    };

    // Cargar las vacaciones del usuario logado
    const holidaysObservable = this.holidayService.getHolidaybyUserId(userId).pipe(
      tap((holidays: Holiday[]) => {
        holidays.forEach((holiday) => {
          const startDate = new Date(holiday.start_date);
          const endDate = new Date(holiday.end_date);

          // Ajustar las fechas a UTC antes de agregar al calendario
          const startDateStr = adjustToUTC(startDate);
          const endDateStr = adjustToUTC(endDate);

          // Verificar si el evento ya existe antes de agregarlo
          if (!this.events.some(event => event.start === startDateStr &&
                                          event.end === endDateStr &&
                                          event.id === holiday.id.toString())) {
            this.events.push({
              id: holiday.id.toString(),
              title: 'Vacaciones',
              start: startDateStr,
              end: endDateStr,
              allDay: true,
            });
          }
        });
      })
    );

    // Cargar los turnos del usuario logado
    const workshiftsObservable = this.workshiftService.listWorkshiftsByUserId(userId).pipe(
      switchMap((shifts: UserWorkshift[]) =>
        this.workshiftService.listWorkshifts().pipe(
          tap((workshiftTypes) => {
            this.workshiftTypes = workshiftTypes;
            shifts.forEach((shift) => {
              const workshiftType = this.workshiftTypes.find(type => type.id === shift.wks_id);
              if (workshiftType) {
                const start_hour = workshiftType.starting_hour;
                const end_hour = workshiftType.ending_hour;
                const date = new Date(shift.date);

                // Ajustar la fecha al UTC antes de usarla
                const dateStr = adjustToUTC(date);

                // Verificar si el evento ya existe antes de agregarlo
                if (!this.events.some(event => event.start === new Date(`${dateStr}T${start_hour}:00`).toISOString() &&
                                                event.end === new Date(`${dateStr}T${end_hour}:00`).toISOString() &&
                                                event.id === shift.wks_id.toString())) {
                  this.events.push({
                    user_id: shift.user_id.toString(),
                    id: shift.wks_id.toString(),
                    title: workshiftType.name,
                    date: dateStr,
                    start: new Date(`${dateStr}T${start_hour}:00`).toISOString(),
                    end: new Date(`${dateStr}T${end_hour}:00`).toISOString(),
                    allDay: false,
                  });
                }
              }
            });
          })
        )
      )
    );

    // Usar forkJoin para ejecutar ambas observables en paralelo y esperar a que ambas se completen
    forkJoin([holidaysObservable, workshiftsObservable]).subscribe({
      next: () => {
        // Este bloque se ejecuta cuando todas las observables se completan
      },
      complete: () => {
        console.log("Eventos antes de asignar a calendarOptions:", this.events);

        // Actualizar los eventos en la configuración del calendario
        this.calendarOptions.set({
          ...this.calendarOptions(),  // Usar el valor actual del calendario
          events: this.events  // Actualizamos los eventos
        });

        this.cdr.detectChanges();  // Forzar la detección de cambios

        console.log('Eventos en calendarOptions:', this.calendarOptions().events);

        // Cambiar el indicador de carga a falso una vez que se ha completado
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar eventos:', err);
        this.isLoading = false;  // Cambiar el estado de carga en caso de error
      }
    });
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

  back(){
      this.location.back();
  }

}
