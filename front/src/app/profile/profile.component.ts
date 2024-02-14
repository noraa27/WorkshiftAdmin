import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HttpClientModule, MatCardModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  providers: []
})
export class ProfileComponent {

  username = sessionStorage.getItem('username')
  name = sessionStorage.getItem('name')
  lastName = sessionStorage.getItem('lastName')
  mail = sessionStorage.getItem('mail')
  dni = sessionStorage.getItem('dni')
  dateOfBirth = sessionStorage.getItem('dateOfBirth')
  phone = sessionStorage.getItem('phone')

}

