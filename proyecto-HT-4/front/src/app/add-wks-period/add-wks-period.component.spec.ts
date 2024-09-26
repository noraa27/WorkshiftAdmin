import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksPeriodComponent } from './add-wks-period.component';

describe('AddWksPeriodComponent', () => {
  let component: AddWksPeriodComponent;
  let fixture: ComponentFixture<AddWksPeriodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksPeriodComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksPeriodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
