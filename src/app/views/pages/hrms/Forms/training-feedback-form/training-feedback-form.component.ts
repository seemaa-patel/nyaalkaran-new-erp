import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-training-feedback-form',
  templateUrl: './training-feedback-form.component.html',
  styleUrls: ['./training-feedback-form.component.scss'],
})
export class TrainingFeedbackFormComponent implements OnInit {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  path: any;
  nomineeList: any[] = [];
  feedbackForm: FormGroup | any;
  feedbackId: any = '';
  empId: any = '';
  buttonLabel: any;
  constructor(
    private employeeService: EmployeeService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.path = this.router.url;

    this.route.paramMap.subscribe((params) => {
      this.empId = params.get('empId');
      this.feedbackId = params.get('id'); // feedback id

      if (this.feedbackId) {
        this.buttonLabel = 'Update';
        this.loadFeedbackForEdit(this.feedbackId);
      } else {
        this.buttonLabel = 'Save';
      }
    });

    this.feedbackForm = this.fb.group({
      employeeId: [this.feedbackId],
trainingFeedbackId: [null],
      isUseful: [''],
      employeeName: [''],
      trainingName: [''],
      isExpectationFulfilled: [''],
      actionList: [''],
      mostEnjoyedSubjects: [''],
      leastEnjoyedSubject: [''],
      isEnvironmentConducive: [''],
      recommendedChanges: [''],
      feedbackComments: [''],
    });
  }
  goBack() {
    window.history.back(); // goes to previous page
  }
  submitted = false;

  onSubmit(): void {
    this.submitted = true;

    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Please fill all mandatory fields',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        heightAuto: false,
      });
      return;
    }

    const formValue = this.feedbackForm.value;
    const data = {
      isUseful: formValue.isUseful,
      employeeName: formValue.employeeName,
      trainingName: formValue.trainingName,
      isExpectationFulfilled: formValue.isExpectationFulfilled,
      actionList: formValue.actionList,
      mostEnjoyedSubjects: formValue.mostEnjoyedSubjects,
      leastEnjoyedSubject: formValue.leastEnjoyedSubject,
      isEnvironmentConducive: formValue.isEnvironmentConducive,
      recommendedChanges: formValue.recommendedChanges,
      feedbackComments: formValue.feedbackComments,
    };

    // UPDATE
    if (formValue.trainingFeedbackId && formValue.trainingFeedbackId !== 0) {
      this.employeeService
        .updateTrainingFeedbackData(formValue.trainingFeedbackId, data)
        .subscribe(() => {
          this.afterSuccess('Feedback updated successfully!');
        });
    }

    // INSERT
    else {
      this.employeeService.insertTrainingFeedback(data).subscribe(() => {
        this.afterSuccess('Feedback added successfully!');
      });
    }
  }
  private afterSuccess(message: string): void {
    Swal.fire({
      icon: 'success',
      title: message,
      toast: true,
      position: 'bottom-end',
      timer: 2000,
      showConfirmButton: false,
    });

    if (this.fromModal) {
      this.closeModals();
    } else {
      this.router.navigate(['/hrms/employee-form/edit', this.empId]);
    }
  }
 private loadFeedbackForEdit(id: string): void {
    this.employeeService
      .getTrainingFeedbacksByEmployeeId2(id)
      .subscribe((data) => {
        this.feedbackForm.patchValue({
          trainingFeedbackId: data.data.trainingFeedbackId,
          employeeId: data.data.employeeId,
          isUseful: data.data.isUseful,
          employeeName: data.data.employeeName,
          trainingName: data.data.trainingName,
          isExpectationFulfilled: data.data.isExpectationFulfilled,
          actionList: data.data.actionList,
          mostEnjoyedSubjects: data.data.mostEnjoyedSubjects,
          leastEnjoyedSubject: data.data.leastEnjoyedSubject,
          isEnvironmentConducive: data.data.isEnvironmentConducive,
          recommendedChanges: data.data.recommendedChanges,
          feedbackComments: data.data.feedbackComments,
        });
      });
  }

  cancel() {
    if (this.fromModal) {
      this.closeModals();
    } else {
      this.router.navigate(['/hrms/employee-form/edit', this.empId]);
    }
  }
}
