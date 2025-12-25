import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentdeletemodalComponent } from './departmentdeletemodal.component';

describe('DepartmentdeletemodalComponent', () => {
  let component: DepartmentdeletemodalComponent;
  let fixture: ComponentFixture<DepartmentdeletemodalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DepartmentdeletemodalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentdeletemodalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
