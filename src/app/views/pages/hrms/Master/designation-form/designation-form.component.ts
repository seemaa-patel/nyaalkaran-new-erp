import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { MatSnackBar } from '@angular/material/snack-bar'; // Import MatSnackBar
import Swal from 'sweetalert2';
import { EmployeeService } from '../../../../../services/hrms/employee.service';

import { ActivatedRoute, Router } from '@angular/router';
// import { DepartmentService } from '../../../../../services/hrms/department.service';
import { DesignationService } from 'src/app/services/hrms/designation.service';

@Component({
  selector: 'app-designation-form',
  templateUrl: './designation-form.component.html',
  styleUrls: ['./designation-form.component.scss'],
})
export class DesignationFormComponent implements OnInit {
  DesignationForms: FormGroup | any;
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false;
  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private service: DesignationService,
    private router: Router,
    // private matSnackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}
  path: any;
  designation: any;
  desig: boolean = false;
  designationId: any = '';
  ngOnInit(): void {
    this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');

    // 1️⃣ Create form FIRST
    this.DesignationForms = this.fb.group({
      designationName: ['', Validators.required],
    });

    // 2️⃣ Read route param
    this.designationId = Number(this.route.snapshot.paramMap.get('id'));

    // 3️⃣ Detect edit mode
    if (this.designationId) {
      this.isEditMode = true;
      this.getDesignationDetails();
    }
  }

  goBack() {
    window.history.back(); // goes to previous page
  }
  getDesignationDetails() {
    this.service.getDesignationDetails(this.designationId).subscribe(
      (response: any) => {
        console.log('response', response);

        // ✅ Patch only matching fields (SAME AS DEPARTMENT)
        this.DesignationForms.patchValue({
          designationName: response.data.designationName,
        });
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }

  isLoading = false;
  isEditMode = false;
  submitted = false;

  onSubmit() {
    this.submitted = true;

    if (this.DesignationForms.invalid) {
      this.DesignationForms.markAllAsTouched();
      return;
    }

    // 🔥 IMPORTANT FIX
    const formValue = this.DesignationForms.getRawValue();
    const submittedDesignation = formValue.designationName?.trim();

    if (!submittedDesignation) {
      return;
    }

    this.employeeService.getDesignationsdetail().subscribe(
      (response: any) => {
        const designationList = Array.isArray(response)
          ? response
          : response?.data || [];

        const designationExists = designationList.some(
          (des: any) =>
            des.designationName?.toLowerCase() ===
              submittedDesignation.toLowerCase() &&
            (!this.isEditMode || des.designationId !== this.designationId)
        );

        if (designationExists) {
          Swal.fire({
            icon: 'error',
            title: 'Designation already exists',
            toast: true,
            position: 'bottom-end',
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }

        // 🔁 ADD / UPDATE (SAME AS DEPARTMENT)
        if (this.isEditMode) {
          this.service
            .updateDesignationdetail(this.designationId, {
              designationName: submittedDesignation,
            })
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Designation updated successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/designation-list']);
            });
        } else {
          this.employeeService
            .insertdialogdesignationdetail({
              designationName: submittedDesignation,
            })
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Designation added successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/designation-list']);
            });
        }
      },
      () => {
        Swal.fire({
          icon: 'error',
          title: 'Error fetching designation list',
          toast: true,
          position: 'bottom-end',
          timer: 2000,
          showConfirmButton: false,
        });
      }
    );
  }

  cancle() {
    if (this.fromModal) {
      this.closeModals(); // ✅ Close modal if opened from another component
    } else {
      this.router.navigate(['hrms/designation-list']);
    }
  }
}
