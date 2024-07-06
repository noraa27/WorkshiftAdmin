import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListWksChangeRequestsComponent } from './list-wks-change-requests.component';

describe('ListWksChangeRequestsComponent', () => {
  let component: ListWksChangeRequestsComponent;
  let fixture: ComponentFixture<ListWksChangeRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListWksChangeRequestsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListWksChangeRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
