import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksMemberComponent } from './add-wks-member.component';

describe('AddWksMemberComponent', () => {
  let component: AddWksMemberComponent;
  let fixture: ComponentFixture<AddWksMemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksMemberComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
