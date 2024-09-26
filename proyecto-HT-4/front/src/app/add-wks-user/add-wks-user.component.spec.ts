import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksUserComponent } from './add-wks-user.component';

describe('AddWksUserComponent', () => {
  let component: AddWksUserComponent;
  let fixture: ComponentFixture<AddWksUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksUserComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
