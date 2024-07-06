import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHolidayRequestsComponent } from './list-holiday-requests.component';

describe('ListHolidayRequestsComponent', () => {
  let component: ListHolidayRequestsComponent;
  let fixture: ComponentFixture<ListHolidayRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListHolidayRequestsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListHolidayRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
