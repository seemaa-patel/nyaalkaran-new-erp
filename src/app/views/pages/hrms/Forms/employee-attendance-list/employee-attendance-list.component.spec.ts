import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAttendanceListComponent } from './employee-attendance-list.component';

describe('EmployeeAttendanceListComponent', () => {
  let component: EmployeeAttendanceListComponent;
  let fixture: ComponentFixture<EmployeeAttendanceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeAttendanceListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeAttendanceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
