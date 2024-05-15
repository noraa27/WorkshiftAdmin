import { Component, DoCheck } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
// import { CalendarModule } from './calendar/calendar.module';
// import { CalendarModule } from 'angular-calendar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, RouterOutlet, RouterModule, MatIconModule, MatButtonModule, MatToolbarModule, MatMenuModule, /*CalendarModule*/],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements DoCheck {
  title = 'front';
  isMenuRequired = false;
  // menuTrigger: any; // You can replace 'any' with the correct type if you have it

  constructor(private router: Router){}

  ngDoCheck(): void {
    let currentURL = this.router.url;
    if(currentURL == '/login'){
      this.isMenuRequired = false;
    }else{
      this.isMenuRequired = true;
    }
    
  }
}
