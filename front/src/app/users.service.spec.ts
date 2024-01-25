import { HttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { UsersService } from '../services/users.service';

describe('UsersService', () => {
  let httpClient: HttpClient;
  let service: UsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({imports: [HttpClientTestingModule]});
    service = TestBed.inject(UsersService);
  });

   // Inject the http service and test controller for each test
   httpClient = TestBed.get(HttpClient);

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
