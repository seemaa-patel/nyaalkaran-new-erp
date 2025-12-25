import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { id } from '@swimlane/ngx-datatable';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-nominee-form',
  templateUrl: './nominee-form.component.html',
  styleUrls: ['./nominee-form.component.scss'],
})
export class NomineeFormComponent implements OnInit {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  path: any;
  nomineeList: any[] = [];
  aadharcardFilepathFile: any = '';
  bankPassbookFilepathFile: any = '';
  buttonLabel: any;
  nomineeId: any = '';
  NomineeForm: FormGroup | any;
  empId: any = '';
  constructor(
    private employeeService: EmployeeService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.path = this.router.url;

    // 🔥 Read route params (same as Training Feedback)
    this.route.paramMap.subscribe((params) => {
      this.empId = params.get('empId');
      this.nomineeId = params.get('id'); // nominee id

      if (this.nomineeId) {
        this.buttonLabel = 'Update';
        this.loadEmployeeDatainEdit(this.nomineeId);
      } else {
        this.buttonLabel = 'Save';
      }
    });

    // 🔥 Nominee Form (same structure as feedbackForm)
    this.NomineeForm = this.fb.group({
      // IMPORTANT for update check
      employeeId: [this.nomineeId],
      id: [null],
      occupation: [''],
      nameNomineeMember: [''],
      contactNo: [''],
      birthdateNominee: [''],
      nomineeEmailId: [''],
      relationship: [''],

      bankAccHolderName: [''],
      bankName: [''],
      branchName: [''],
      ifscCode: [''],
      bankAccountno: [''],

      aadharcardFilepath: [''],
      bankPassbookFilepath: [''],
    });
  }

  goBack() {
    window.history.back(); // goes to previous page
  }
  selectedAadharFileName: string = '';
  selectedAadharFile: File | null = null;

  onAadharFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedAadharFile = file;
    this.selectedAadharFileName = file.name;

    // store name in form
    this.NomineeForm.patchValue({
      aadharCardFileNamePath: file.name,
    });
  }
  selectedPassbookFile: File | null = null;
  selectedPassbookFileName: string = '';
  onPassbookFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedPassbookFileName = file.name;
    this.selectedPassbookFile = file;
    this.NomineeForm.patchValue({
      bankPassbookFileNamePath: file.name,
    });
  }
  removeAadharFile() {
    this.selectedAadharFile = null;
    this.selectedAadharFileName = '';

    this.NomineeForm.patchValue({
      aadharCardFileNamePath: '',
    });
  }
  removePassbookFile() {
    this.selectedPassbookFile = null;
    this.selectedPassbookFileName = '';

    this.NomineeForm.patchValue({
      bankPassbookFileNamePath: '',
    });
  }
  submitted = false;

  onSubmitNominee(): void {
    this.submitted = true;

    // 🔴 VALIDATION (same as Training Feedback)
    if (this.NomineeForm.invalid) {
      this.NomineeForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Please fill all mandatory fields',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        heightAuto: false,
      });
      return;
    }

    const formValue = this.NomineeForm.value;
    console.log('formValue', formValue);
    const nomineeData = {
      // employeeId: formValue.employeeId,
      occupation: formValue.occupation,
      nameNomineeMember: formValue.nameNomineeMember,
      contactNo: formValue.contactNo,
      birthdateNominee: formValue.birthdateNominee,
      nomineeEmailId: formValue.nomineeEmailId,
      relationship: formValue.relationship,

      bankAccHolderName: formValue.bankAccHolderName,
      bankName: formValue.bankName,
      branchName: formValue.branchName,
      ifscCode: formValue.ifscCode,
      bankAccountno: formValue.bankAccountno,
    };

    const formData = new FormData();

    // 🔹 JSON ARRAY
    formData.append(
      'nomineeData',
      new Blob([JSON.stringify(nomineeData)], { type: 'application/json' })
    );

    // 🔥 UPDATE
    if (formValue.id && formValue.id !== 0) {
      this.employeeService
        .updateNomineeData(formValue.id, formData)
        .subscribe(() => {
          this.afterSuccess('Nominee updated successfully!');
        });
    }

    // 🔥 INSERT
    else {
      this.employeeService.insertNomineedetail(formData).subscribe(() => {
        this.afterSuccess('Nominee added successfully!');
      });
    }
  }

  /* ---------------- SUCCESS HANDLER (same as Training Feedback) ---------------- */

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
  aadhaarCardFile: any = '';
  bankPassbookFile: any = '';
  /* ---------------- LOAD DATA FOR EDIT (same pattern) ---------------- */

  private loadEmployeeDatainEdit(id: string): void {
    this.employeeService.getNomineeId(id).subscribe(
      (data) => {
        console.log('data', data);
        this.aadharcardFilepathFile =
          data.aadharcardFilepath?.split('/').pop() ?? '';
        this.bankPassbookFilepathFile =
          data.bankPassbookFilepath?.split('/').pop() ?? '';

        // this.aadhaarCardFile = this.aadharcardFilepathFile;
        // this.bankPassbookFile = this.bankPassbookFilepathFile;

        console.log('dataaaa', data);
        // this.bindDepartmenttiondetail();
        // this.bindDropdownDataLoc();
        this.NomineeForm.patchValue({
          id: data.data.id,
          employeeId: data.data.employeeId,
          occupation: data.data.occupation,
          nameNomineeMember: data.data.nameNomineeMember,
          contactNo: data.data.contactNo,
          birthdateNominee: data.data.birthdateNominee,
          nomineeEmailId: data.data.nomineeEmailId,
          relationship: data.data.relationship,
          bankAccHolderName: data.data.bankAccHolderName,
          ifscCode: data.data.ifscCode,
          bankAccountno: data.data.bankAccountno,
          aadharcardFilepath: data.data.aadharcardFilepath, // file name only
          bankName: data.data.bankName,
          bankPassbookFilepath: data.data.bankPassbookFilepath, // file name only
          branchName: data.data.branchName,
        });
        this.aadhaarCardFile = this.aadharcardFilepathFile;
        this.bankPassbookFile = this.bankPassbookFilepathFile;
      },
      (error) => {
        console.error('Error fetching nominee data:', error);
      }
    );
  }
  cancelNominee() {
    if (this.fromModal) {
      this.closeModals(); // ✅ Close modal if opened from another component
    } else {
      this.router.navigate(['hrms/employee-form/edit', this.empId]);
    }
  }
}
