import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksAutoComponent } from './add-wks-auto.component';

describe('AddWksAutoComponent', () => {
  let component: AddWksAutoComponent;
  let fixture: ComponentFixture<AddWksAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksAutoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
