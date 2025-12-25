import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-training-form',
  templateUrl: './training-form.component.html',
  styleUrls: ['./training-form.component.scss'],
})
export class TrainingFormComponent implements OnInit {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  path: any;
  buttonLabel: any;
  nomineeList: any[] = [];

  TrainingForm: FormGroup | any;
  empId: any = '';
  constructor(
    private employeeService: EmployeeService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.path = this.router.url;

    this.route.paramMap.subscribe((params) => {
      const trainingId = params.get('id');
      this.empId = params.get('id');

      if (trainingId) {
        // EDIT MODE
        this.buttonLabel = 'Update';
        this.loadTrainingForEdit(trainingId);
      } else {
        // ADD MODE
        this.buttonLabel = 'Save';
      }
    });

    this.TrainingForm = this.fb.group({
      trainee: [''],
      trainingId: [null],
      employeeId: [this.empId],
      trainingStartDate: [''],
      trainingTitle: [''],
      cost: [null],
      trainer: [''],
      trainingStatus: [''],
      timePeriodDays: [null],
      description: [''],
      venue: [''],
      remarks: [''],
      trainingEndDate: [''],
    });
  }

  goBack() {
    window.history.back(); // goes to previous page
  }
  submitted = false;

  onSubmit(): void {
    this.submitted = true;

    if (this.TrainingForm.invalid) {
      this.TrainingForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Please fill all mandatory fields',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        heightAuto: false,
      });
      return;
    }

    const formValue = this.TrainingForm.value;
    const data = {
      trainee: formValue.trainee,
      trainingStartDate: formValue.trainingStartDate,
      trainingTitle: formValue.trainingTitle,
      cost: formValue.cost,
      trainer: formValue.trainer,
      trainingStatus: formValue.trainingStatus,
      timePeriodDays: formValue.timePeriodDays,
      description: formValue.description,
      venue: formValue.venue,
      remarks: formValue.remarks,
      trainingEndDate: formValue.trainingEndDate,
    };

    // UPDATE
    if (formValue.trainingId && formValue.trainingId !== 0) {
      this.employeeService
        .updateTrainingData(formValue.trainingId, data)
        .subscribe(() => {
          this.afterSuccess('Training updated successfully!');
          this.router.navigate(['hrms/employee-form/edit', this.empId]);
        });
    }
    // INSERT
    else {
      this.employeeService.insertTrainingdetail(data).subscribe(() => {
        this.afterSuccess('Training added successfully!');
        this.router.navigate(['hrms/employee-form/edit', this.empId]);
      });
    }
  }
  private loadTrainingForEdit(id: string): void {
    this.employeeService.getTrainingsByEmployeeId(id).subscribe((data) => {
      this.TrainingForm.patchValue({
        trainingId: data.data.trainingId,
        trainee: data.data.trainee,
        employeeId: data.data.employeeId,

        trainingTitle: data.data.trainingTitle,
        cost: data.data.cost,
        trainer: data.data.trainer,
        trainingStatus: data.data.trainingStatus,
        timePeriodDays: data.data.timePeriodDays,
        description: data.data.description,
        venue: data.data.venue,
        remarks: data.data.remarks,
        trainingStartDate: this.formatDateForInput(data.data.trainingStartDate),
        trainingEndDate: this.formatDateForInput(data.data.trainingEndDate),
      });
    });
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
      this.router.navigate(['hrms/training-list']);
    }
  }

  canceltraining() {
    if (this.fromModal) {
      this.closeModals();
    } else {
      window.history.back();
    }
  }

  private formatDateForInput(dateStr: string): string {
    if (!dateStr) return '';

    const [day, month, year] = dateStr.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
}
