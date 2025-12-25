import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignationdeletemodalComponent } from './designationdeletemodal.component';

describe('DesignationdeletemodalComponent', () => {
  let component: DesignationdeletemodalComponent;
  let fixture: ComponentFixture<DesignationdeletemodalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DesignationdeletemodalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignationdeletemodalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
