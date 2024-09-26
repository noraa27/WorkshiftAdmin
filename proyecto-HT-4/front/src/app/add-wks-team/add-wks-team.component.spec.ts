import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWksTeamComponent } from './add-wks-team.component';

describe('AddWksTeamComponent', () => {
  let component: AddWksTeamComponent;
  let fixture: ComponentFixture<AddWksTeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWksTeamComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddWksTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
