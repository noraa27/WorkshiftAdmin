import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListWorkshiftsComponent } from './list-workshifts.component';

describe('ListWorkshiftsComponent', () => {
  let component: ListWorkshiftsComponent;
  let fixture: ComponentFixture<ListWorkshiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListWorkshiftsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListWorkshiftsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
