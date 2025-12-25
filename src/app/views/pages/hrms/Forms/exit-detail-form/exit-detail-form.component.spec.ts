import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExitDetailFormComponent } from './exit-detail-form.component';

describe('ExitDetailFormComponent', () => {
  let component: ExitDetailFormComponent;
  let fixture: ComponentFixture<ExitDetailFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExitDetailFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExitDetailFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
