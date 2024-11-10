import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksPeriodCalendarComponent } from './add-wks-period-calendar.component';

describe('AddWksPeriodCalendarComponent', () => {
  let component: AddWksPeriodCalendarComponent;
  let fixture: ComponentFixture<AddWksPeriodCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksPeriodCalendarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksPeriodCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
