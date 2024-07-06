import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksChangeRequestComponent } from './add-wks-change-request.component';

describe('AddWksChangeRequestComponent', () => {
  let component: AddWksChangeRequestComponent;
  let fixture: ComponentFixture<AddWksChangeRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksChangeRequestComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksChangeRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
