import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainreportTableComponent } from './mainreport-table.component';

describe('MainreportTableComponent', () => {
  let component: MainreportTableComponent;
  let fixture: ComponentFixture<MainreportTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MainreportTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainreportTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
