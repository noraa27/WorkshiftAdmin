import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalSelectionTeamComponent } from './modal-selection-team.component';

describe('ModalSelectionTeamComponent', () => {
  let component: ModalSelectionTeamComponent;
  let fixture: ComponentFixture<ModalSelectionTeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalSelectionTeamComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ModalSelectionTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
