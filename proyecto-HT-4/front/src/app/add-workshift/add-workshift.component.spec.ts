import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWorkshiftComponent } from './add-workshift.component';

describe('AddWorkshiftComponent', () => {
  let component: AddWorkshiftComponent;
  let fixture: ComponentFixture<AddWorkshiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWorkshiftComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWorkshiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
