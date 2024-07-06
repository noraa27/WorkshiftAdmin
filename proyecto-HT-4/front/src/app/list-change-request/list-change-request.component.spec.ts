import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListChangeRequestComponent } from './list-change-request.component';

describe('ListChangeRequestComponent', () => {
  let component: ListChangeRequestComponent;
  let fixture: ComponentFixture<ListChangeRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListChangeRequestComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListChangeRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
