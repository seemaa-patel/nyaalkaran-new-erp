import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-exit-detail-form',
  templateUrl: './exit-detail-form.component.html',
  styleUrls: ['./exit-detail-form.component.scss'],
})
export class ExitDetailFormComponent implements OnInit {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  path: any;
  nomineeList: any[] = [];
  buttonLabel: any;
  ExitDetailsForm: FormGroup | any;
  empId: any = '';
  exitId: any = '';
  constructor(
    private employeeService: EmployeeService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.path = this.router.url;
    this.getDesignationsdetail();
    // 🔥 Read route params (same pattern as Nominee / Training)
    this.route.paramMap.subscribe((params) => {
      this.empId = params.get('empId');
      this.exitId = params.get('id'); // exit id

      if (this.exitId) {
        this.buttonLabel = 'Update';
        this.loadExitDetailsForEdit(this.exitId);
      } else {
        this.buttonLabel = 'Save';
      }
    });

    // 🔥 Exit Details Form
    this.ExitDetailsForm = this.fb.group({
      // IMPORTANT for update
empExitId:[],
      employeeId: [this.exitId],
      empDesignation: [''],
      interviewerName: [''],
      employeeStatus: [''],
      joiningDate: [''],
      separationDate: [''],

      reasonLeaving: [''],
      queEmpWellbeingTxt: [''],
      queLikeMostOrgTxt: [''],
      queShareTxt: [''],

      isHandoverAsset: [false],
      isResignLetterSubmitted: [false],
      isNoticePeriodServed: [false],


      //File
      handoverWorkFile: [null],
      resignationLetterFile: [null],
      form16File: [null],
      declarationLetterFile: [null],
    });
  }

  goBack() {
    window.history.back(); // goes to previous page
  }


  selectedResignationFile: File | null = null;
  selectedResignationFileName: string = '';
  onResignationFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedResignationFileName = file.name;
    this.selectedResignationFile = file;
    this.ExitDetailsForm.patchValue({
      resignationLetterFile: file.name,
    });
  }

  removeResignationFile() {
    this.selectedResignationFile = null;
    this.selectedResignationFileName = '';

    this.ExitDetailsForm.patchValue({
      resignationLetterFile: '',
    });
  }


// ===== Files =====
handoverWorkFile: File | null = null;
handoverWorkFileName = '';

form16File: File | null = null;
form16FileName = '';

declarationLetterFile: File | null = null;
declarationFileName = '';


// ===== Handlers =====
onHandoverFileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.handoverWorkFile = file;
  this.handoverWorkFileName = file.name;

  this.ExitDetailsForm.patchValue({
    handoverWorkFile: file.name
  });
}

removeHandoverFile() {
  this.handoverWorkFile = null;
  this.handoverWorkFileName = '';

  this.ExitDetailsForm.patchValue({
    handoverWorkFile: ''
  });
}


// ===== Form 16 =====
onForm16FileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.form16File = file;
  this.form16FileName = file.name;

  this.ExitDetailsForm.patchValue({
    form16File: file.name
  });
}

removeForm16File() {
  this.form16File = null;
  this.form16FileName = '';

  this.ExitDetailsForm.patchValue({
    form16File: ''
  });
}


// ===== Declaration =====
onDeclarationFileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.declarationLetterFile = file;
  this.declarationFileName = file.name;

  this.ExitDetailsForm.patchValue({
    declarationLetterFile: file.name
  });
}

removeDeclarationFile() {
  this.declarationLetterFile = null;
  this.declarationFileName = '';

  this.ExitDetailsForm.patchValue({
    declarationLetterFile: ''
  });
}








  submitted = false;

  onSubmit(): void {
    this.submitted = true;

    // 🔴 VALIDATION (same pattern)
    if (this.ExitDetailsForm.invalid) {
      this.ExitDetailsForm.markAllAsTouched();

      Swal.fire({
        icon: 'warning',
        title: 'Please Fill All The Mandatory Fields.',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        allowEscapeKey: false,
        heightAuto: false,
      });
      return;
    }

    const formValue = this.ExitDetailsForm.value;
    const exitdata = {
      // employeeId: formValue.employeeId,
      interviewerName: formValue.interviewerName,
      employeeStatus: formValue.employeeStatus,
      joiningDate: formValue.joiningDate,
      separationDate: formValue.separationDate,

      reasonLeaving: formValue.reasonLeaving,
      queEmpWellbeingTxt: formValue.queEmpWellbeingTxt,
      queLikeMostOrgTxt: formValue.queLikeMostOrgTxt,
      queShareTxt: formValue.queShareTxt,

      isHandoverAsset: formValue.isHandoverAsset,
      isResignLetterSubmitted: formValue.isResignLetterSubmitted,
      isNoticePeriodServed: formValue.isNoticePeriodServed,
    };
    const formData = new FormData();
    formData.append(
      'exitData',
      new Blob([JSON.stringify(exitdata)], { type: 'application/json' })
    );

    formData.append(
      'resignationLetterFile',
      this.selectedResignationFile ? this.selectedResignationFile : new Blob()
    );
    formData.append(
      'handoverWorkFile',
      this.handoverWorkFile ? this.handoverWorkFile : new Blob()
    );
    formData.append(
      'form16File',
      this.form16File ? this.form16File : new Blob()
    );
    formData.append(
      'declarationLetterFile',
      this.declarationLetterFile ? this.declarationLetterFile : new Blob()
    );
   

    // 🔥 UPDATE
    if (formValue.empExitId && formValue.empExitId !== 0) {
      this.employeeService
        .updateExitDetailData(formValue.empExitId, formData)
        .subscribe(() => {
          this.afterSuccess('Exit details updated successfully!');
        });
    }

    // 🔥 INSERT
    else {
      this.employeeService.insertExitdetail(formData).subscribe(() => {
        this.afterSuccess('Exit details added successfully!');
      });
    }
  }
  private loadExitDetailsForEdit(id: string): void {
    this.employeeService.getExitDetailsByEmployeeId2(id).subscribe((data) => {
      this.ExitDetailsForm.patchValue({
        empExitId: data.data.empExitId,
        employeeId: data.data.employeeId,
        empDesignation: data.data.empDesignation,
        interviewerName: data.data.interviewerName,
        employeeStatus: data.data.employeeStatus,
        joiningDate: data.data.joiningDate,
        separationDate: data.data.separationDate,
        reasonLeaving: data.data.reasonLeaving,
        queEmpWellbeingTxt: data.data.queEmpWellbeingTxt,
        queLikeMostOrgTxt: data.data.queLikeMostOrgTxt,
        queShareTxt: data.data.queShareTxt,
        isHandoverAsset: data.data.isHandoverAsset,
        isResignLetterSubmitted: data.data.isResignLetterSubmitted,
        isNoticePeriodServed: data.data.isNoticePeriodServed,
        handoverWorkFilepath: data.data.handoverWorkFilepath,
        resignationLetterFile: data.data.resignationLetterFile,
        form16File: data.data.form16File,
        declarationLetterFile: data.data.declarationLetterFile,
      });
      this.selectedResignationFileName = this.getFileNameFromUrl(data.data.empResignationLetterFilepath);
    this.handoverWorkFileName = this.getFileNameFromUrl(data.data.handoverWorkFilepath);
    this.form16FileName = this.getFileNameFromUrl(data.data.form16Filepath);
    this.declarationFileName = this.getFileNameFromUrl(data.data.declarationLetterFilepath);
    });

  }

  /* ---------------- SUCCESS HANDLER (COMMON) ---------------- */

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
      this.router.navigate(['hrms/nominee-list']);
    }
  }

  cancel() {
    if (this.fromModal) {
      this.closeModals(); // ✅ Close modal if opened from another component
    } else {
      this.router.navigate(['hrms/employee-form/edit', this.empId]);
    }
  }




  designationList: any[] = [];
  filteredDesignations: any[] = [];
  
  designationDropdownOpen = false;
  searchDesignationControl = new FormControl('');
  selectedDesignationName = "";
  
  toggleDesignationDropdown() {
      // this.closeAllDropdowns();
    this.designationDropdownOpen = !this.designationDropdownOpen;
  }
  
  closeDesignationDropdown() {
    this.designationDropdownOpen = false;
  }
  getDesignationsdetail() {
    this.employeeService.getDesignationsdetail().subscribe(
      (response) => {
        this.designationList = Array.isArray(response.data) ? response.data : [response];
        this.filteredDesignations = [...this.designationList];
      },
      (error) => {
        console.error('Designation API failed:', error);
      }
    );
  }
  selectDesignation(item: any) {
    this.selectedDesignationName = item.designationName;
  
    // Set the id to the formControl (backend needs ID)
    this.ExitDetailsForm.patchValue({
      empDesignation: item.designationId
    });
  
    this.closeDesignationDropdown();
  }
  openAddNewDesignation() {
    Swal.fire({
      title: "Add New Designation",
      input: "text",
      inputPlaceholder: "Enter Designation Name",
      showCancelButton: true,
      confirmButtonText: "Save",
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        const newItem = {
          designationId: 0,
          designationName: result.value
        };
        
        this.designationList.push(newItem);
        this.filteredDesignations = [...this.designationList];
  
        this.selectedDesignationName = result.value;
  
        this.ExitDetailsForm.patchValue({
          empDesignation: newItem.designationId
        });
      }
    });
  }
  getFileNameFromUrl(url: string): string {
  if (!url) return '';
  return decodeURIComponent(url.substring(url.lastIndexOf('/') + 1));
}

}
