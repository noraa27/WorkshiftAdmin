import { Component , signal, ChangeDetectorRef, WritableSignal, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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

@Component({
  selector: 'app-team-calendar',
  standalone: true,
  imports: [CommonModule, FullCalendarModule, HttpClientModule],
  templateUrl: './team-calendar.component.html',
  styleUrl: './team-calendar.component.css',
  providers: [HolidayRequestService, HolidaysService, ChangeWKSRequestService, WorkshiftService, provideNativeDateAdapter(), UsersService, TeamsService]
})
export class TeamCalendarComponent implements AfterViewInit{
  @ViewChild(FullCalendarComponent) calendarRef: FullCalendarComponent; // Referencia al calendario

  /*
    calendarOptions: CalendarOptions = {
        plugins: [dayGridPlugin], // Asegúrate de registrar el plugin aquí
        initialView: 'dayGridMonth',
        events: [],  // Se cargará desde la API Flask
        editable: true, // Permite mover y editar eventos
        selectable: true // Permite seleccionar fechas
    };
    */


  ngAfterViewInit() {
    // Si es necesario interactuar con la API del calendario después de que se haya cargado
    console.log('Calendario cargado correctamente');
     if (this.calendarRef) {
           this.calendarRef.getApi().render();
         }
  }

     teamID: any;

    constructor(
       private holidayRequestService: HolidayRequestService,
       private changeRequestService: ChangeWKSRequestService,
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
     workshiftTypes: Workshift[] = [];

     isManager: Boolean = false;

     isLoading = true;  // Indicador de carga

     team: any;

    async ngOnInit(): Promise<void> {
      this.activateRoute.paramMap.subscribe(params => {
                                    this.teamID = params.get('id');
                                  })
      // Cargar las solicitudes de vacaciones y cambio de turno
      this.loadEvents();
      await this.checkIfManager();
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
      selectable: true,
      selectMirror: true,
      //dayMaxEvents: true,
      select: this.handleDateSelect.bind(this),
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
  /*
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
  */

   // Definir selectedDates como un arreglo de objetos con propiedades start y end
     selectedDates: { start: Date; end: Date }[] = [];

     handleDateSelect(event: any) {
       const startDate = new Date(event.start);
       let endDate = new Date(event.end);
       let today = new Date();
       today.setHours(0, 0, 0, 0); // Establece la hora a 00:00:00

       endDate.setDate(endDate.getDate() - 1); // Restar un día
       console.log('today ', today);
       console.log("start ", startDate)
       console.log("end ", endDate)

       if (startDate < today|| endDate < today) {
           this.toastr.warning('No admite fechas pasadas');
           return;
       }

       if(this.isManager){
         // Ajusta endDate al mismo día que startDate si son diferentes
          if (startDate.toDateString() === endDate.toDateString()) {
            endDate = new Date(startDate); // Ambas son el mismo día
          } else {
            /* Si son diferentes, ajusta endDate al final del mismo día de startDate (23:59:59) */
            endDate.setHours(23, 59, 59, 999);
          }

          // Verifica si ambas fechas son válidas
          if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
            // Formatea startDate y endDate en "YYYY-MM-DD"
            const formattedStartDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
            const formattedEndDate = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
            // Almacena el rango de fechas en selectedDates
            this.selectedDates.push({ start: formattedStartDate, end: formattedEndDate });
          } else {
            console.error("Rango de fechas inválido seleccionado:", event);
          }

          // Abre el modal si hay al menos un rango de fechas seleccionado
          if (this.selectedDates.length > 0) {
            this.openModal();
          }
       }

     }

    openModal() {
        const dialogRef = this.dialog.open(ModalSelectionTeamComponent, {
            data: { selectedDates: this.selectedDates, teamID: this.teamID }
        });
        console.log(this.selectedDates);

        dialogRef.afterClosed().subscribe(result => {
            console.log('El modal se cerró con resultado:', result);
            // Limpiar `selectedDates` después de cerrar el modal
            //window.location.reload()
            this.loadEvents();
            this.selectedDates = [];
        });
    }


    handleEvents(events: EventApi[]) {
      this.currentEvents.set(events);
      this.cdr.detectChanges(); // workaround for pressionChangedAfterItHasBeenCheckedError
    }
/*
   loadEvents(){
     this.teamService.getTeamById(this.teamID).subscribe((data) => {this.team = data})
     // Obtener solicitudes de vacaciones
     this.teamService.getMembers(this.teamID).subscribe((members: any) => {
       members.forEach((member) => {
         console.log(member)
         this.holidayService.getHolidaybyUserId(Number(member.id)).subscribe((holidays: Holiday[]) => {
            holidays.forEach((holiday) => {
              // Parse dates from the specific format
              console.log(holiday)
              const startDate = new Date(holiday.start_date);
              const endDate = new Date(holiday.end_date);
              console.log(holiday.start_date);
              console.log(holiday.end_date);
              this.events.push({
                id: holiday.id.toString(),
                title: 'Vacaciones',
                start: startDate.toISOString().split('T')[0],
                end: endDate.toISOString().split('T')[0],
                allDay: true
              });
            });

          // Actualizar el calendario después de agregar los eventos de turnos
          //this.updateCalendarOptions();
          //console.log('Eventos para el calendario después de cargar turnos:', this.events);

          // Llama a detectChanges para forzar la actualización
          //this.cdr.detectChanges();
         })

        // Obtener solicitudes de cambio de turno
        this.workshiftService.listWorkshiftsByUserId(Number(member.id)).subscribe((shifts: UserWorkshift[]) => {
          // Obtener tipos de turnos
          this.workshiftService.listWorkshifts().subscribe((data) => {
            this.workshiftTypes = data;

            shifts.forEach((shift) => {
              // Encontrar el tipo de turno correspondiente
              const workshiftType = this.workshiftTypes.find(type => type.id === shift.wks_id)//; start_hour = type.startingHour; end_hour = type.endingHour);

              //console.log(start_hour + " " + end_hour);
              //console.log('Valor de shift.name:', workshiftType.name);
              //console.log('Tipos de turnos disponibles:', this.workshiftTypes);
              if(workshiftType){
                const start_hour = workshiftType.starting_hour;
                const end_hour = workshiftType.ending_hour;
                //console.log('Horas:', start_hour, end_hour); // Imprimir horas para verificar
                //console.log(`${shift.date}T${start_hour}:00`);
                const date = new Date(shift.date).toISOString().split('T')[0];
               this.events.push({
                 user_id : shift.user_id.toString(),
                 id: shift.wks_id.toString(),
                 title: workshiftType.name, // Mostrar el nombre del turno
                 date: date,
                 start: new Date(`${date}T${start_hour}:00`).toISOString(), // Agregar la hora de inicio
                 end: new Date(`${date}T${end_hour}:00`).toISOString(),     // Agregar la hora de fin
                 //start: new Date(shift.date).toISOString().split('T')[0],
                 //end: new Date(shift.date).toISOString().split('T')[0] ,
                 allDay: false // Cambiar a false si usas franjas horarias
               });
                }

            });

            // Actualizar el calendario después de agregar los eventos de turnos
            this.updateCalendarOptions();
            //console.log('Eventos para el calendario después de cargar turnos:', this.events);

            // Llama a detectChanges para forzar la actualización
            this.cdr.detectChanges();
            });
          });
       });
     });
   }
*/
/*
   loadEvents() {
     this.isLoading = true;
     this.events = [];  // Limpiar eventos actuales

     let userId = Number(sessionStorage.getItem('user_id'));

     // Obtener información del equipo (suponiendo que ya tienes `teamID` disponible)
     this.teamService.getTeamById(this.teamID).subscribe((data) => {
       this.team = data;
     });

     // Obtener miembros del equipo
     this.teamService.getMembers(this.teamID).subscribe((members: any) => {
       const holidaysObservables = [];
       const workshiftsObservables = [];

       // Para cada miembro, agregar las solicitudes de vacaciones y los turnos
       members.forEach((member) => {
         // Agregar solicitudes de vacaciones de cada miembro
         holidaysObservables.push(
           this.holidayService.getHolidaybyUserId(Number(member.id)).pipe(
             tap((holidays: Holiday[]) => {
               holidays.forEach((holiday) => {
                 const startDate = new Date(holiday.start_date);
                 const endDate = new Date(holiday.end_date);
                 this.events.push({
                   id: holiday.id.toString(),
                   title: 'Vacaciones',
                   start: startDate.toISOString().split('T')[0],
                   end: endDate.toISOString().split('T')[0],
                   allDay: true,
                   teamID: this.teamID,
                 });
               });
             })
           )
         );

         // Agregar turnos de cada miembro
         workshiftsObservables.push(
           this.workshiftService.listWorkshiftsByUserId(Number(member.id)).pipe(
             switchMap((shifts: UserWorkshift[]) =>
               this.workshiftService.listWorkshifts().pipe(
                 tap((workshiftTypes) => {
                   this.workshiftTypes = workshiftTypes;
                   shifts.forEach((shift) => {
                     const workshiftType = this.workshiftTypes.find(type => type.id === shift.wks_id);
                     if (workshiftType) {
                       const start_hour = workshiftType.starting_hour;
                       const end_hour = workshiftType.ending_hour;
                       const date = new Date(shift.date).toISOString().split('T')[0];
                       this.events.push({
                         user_id: shift.user_id.toString(),
                         id: shift.wks_id.toString(),
                         title: workshiftType.name,
                         date: date,
                         start: new Date(`${date}T${start_hour}:00`).toISOString(),
                         end: new Date(`${date}T${end_hour}:00`).toISOString(),
                         allDay: false,
                         teamID: this.teamID,
                       });
                     }
                   });
                 })
               )
             )
           )
         );
       });

       // Esperar a que todas las observables de vacaciones y turnos se completen
       forkJoin([...holidaysObservables, ...workshiftsObservables]).subscribe({
         next: () => {
           // Este bloque se ejecuta cuando todas las observables se completan
         },
         complete: () => {
           //console.log("Eventos después de la carga:", this.events);
           console.log("Eventos antes de asignar a calendarOptions:", this.events);

           // Usar set() para actualizar los eventos en la configuración del calendario
           this.calendarOptions.set({
             ...this.calendarOptions(),  // Usar el valor actual del calendario
             events: this.events  // Actualizamos los eventos
           });

           this.cdr.detectChanges();  // Forzar la detección de cambios

           //console.log('Todos los eventos han sido cargados:', this.events);
           console.log('Eventos en calendarOptions:', this.calendarOptions().events);

           // Cambiar el indicador de carga a falso una vez que se ha completado
           this.isLoading = false;
         },
         error: (err) => {
           console.error('Error al cargar eventos:', err);
           this.isLoading = false;  // Cambiar el estado de carga en caso de error
         }
       });
     });
   }
*/
    loadEvents(): void {
      this.isLoading = true;
      this.events = []; // Limpiar eventos actuales

      let userId = Number(sessionStorage.getItem('user_id'));

      // Obtener información del equipo
      this.teamService.getTeamById(this.teamID).subscribe((data) => {
        this.team = data;
      });

      // Obtener miembros del equipo
      this.teamService.getMembers(this.teamID).subscribe((members: any) => {
        const holidaysObservables = [];
        const workshiftsObservables = [];

        // Para cada miembro, agregar las solicitudes de vacaciones y los turnos
        members.forEach((member) => {
          // Agregar solicitudes de vacaciones de cada miembro
          holidaysObservables.push(
            this.holidayService.getHolidaybyUserId(Number(member.id)).pipe(
              tap((holidays: Holiday[]) => {
                holidays.forEach((holiday) => {
                  const startDate = new Date(holiday.start_date);
                  const endDate = new Date(holiday.end_date);

                  // Asegurarse de que las fechas sean en UTC
                  const startUTC = this.toUTCDate(startDate);
                  const endUTC = this.toUTCDate(endDate);

                  // Verificar si el evento ya existe antes de agregarlo
                  if (!this.events.some(event => event.start === startUTC &&
                                                   event.end === endUTC &&
                                                   event.id === holiday.id.toString())) {
                    this.events.push({
                      id: holiday.id.toString(),
                      title: 'Vacaciones',
                      start: startUTC,
                      end: endUTC,
                      allDay: true,
                      teamID: this.teamID,
                    });
                  }
                });
              })
            )
          );

          // Agregar turnos de cada miembro
          workshiftsObservables.push(
            this.workshiftService.listWorkshiftsByUserId(Number(member.id)).pipe(
              switchMap((shifts: UserWorkshift[]) =>
                this.workshiftService.listWorkshifts().pipe(
                  tap((workshiftTypes) => {
                    this.workshiftTypes = workshiftTypes;
                    shifts.forEach((shift) => {
                      const workshiftType = this.workshiftTypes.find(type => type.id === shift.wks_id);
                      if (workshiftType) {
                        const start_hour = workshiftType.starting_hour;
                        const end_hour = workshiftType.ending_hour;
                        let date = new Date(shift.date);
                        console.log("Original date:", date);

                        // Ajustar la fecha a la zona horaria local sin cambios automáticos a UTC
                        const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000); // Ajusta la fecha a la zona horaria local

                        // Extraer la fecha en formato YYYY-MM-DD
                        const formattedDate = localDate.toISOString().split('T')[0];

                        console.log("Formatted date:", formattedDate); // Resultado esperado: 2025-01-07

                        const dateStr = this.toUTCDate(date);  // Convertir fecha a UTC

                        // Verificar si el evento ya existe antes de agregarlo
                        if (!this.events.some(event => event.start === new Date(`${formattedDate}T${start_hour}:00`).toISOString() &&
                                                       event.end === new Date(`${formattedDate}T${end_hour}:00`).toISOString() &&
                                                       event.id === shift.wks_id.toString())) {
                          this.events.push({
                            user_id: shift.user_id.toString(),
                            id: shift.wks_id.toString(),
                            title: workshiftType.name,
                            date: date,
                            start: new Date(`${formattedDate}T${start_hour}:00`).toISOString(),
                            end: new Date(`${formattedDate}T${end_hour}:00`).toISOString(),
                            allDay: false,
                            teamID: this.teamID,
                          });
                        }
                      }
                    });
                  })
                )
              )
            )
          );
        });

        // Esperar a que todas las observables de vacaciones y turnos se completen
        forkJoin([...holidaysObservables, ...workshiftsObservables]).subscribe({
          next: () => {},
          complete: () => {
            console.log("Eventos antes de asignar a calendarOptions:", this.events);

            // Usar set() para actualizar los eventos en la configuración del calendario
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
      });
    }

    // Función para convertir las fechas a formato UTC sin hora
    toUTCDate(date: Date): string {
      const year = date.getUTCFullYear();
      const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Meses de 0-11 a 1-12
      const day = String(date.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    updateCalendarOptions() {
      // Usar el API de Signals para actualizar los eventos
      this.calendarOptions.update((currentOptions) => ({
        ...currentOptions,
        events: this.events  // Asigna los eventos cargados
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

    back(){
        this.location.back();
    }

    async checkIfManager() {
        try {
            const data = await this.userService.checkIfManager(sessionStorage['username']).toPromise();
            this.isManager = data.is_manager;
        } catch (error) {
            console.error("Error checking if manager:", error);
        }
    }

}
