import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingFeedbackFormComponent } from './training-feedback-form.component';

describe('TrainingFeedbackFormComponent', () => {
  let component: TrainingFeedbackFormComponent;
  let fixture: ComponentFixture<TrainingFeedbackFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TrainingFeedbackFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingFeedbackFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
