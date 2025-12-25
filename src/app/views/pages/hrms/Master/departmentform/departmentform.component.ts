import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { MatSnackBar } from '@angular/material/snack-bar'; // Import MatSnackBar
import Swal from 'sweetalert2';
import { EmployeeService } from '../../../../../services/hrms/employee.service';

import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService } from '../../../../../services/hrms/department.service';
@Component({
  selector: 'app-departmentform',
  templateUrl: './departmentform.component.html',
  styleUrls: ['./departmentform.component.scss'],
})
export class DepartmentformComponent implements OnInit {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  DepartmentForms: FormGroup | any;
  // departmentId: number | any;
  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private service: DepartmentService,
    private router: Router,
    // private matSnackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}
  path: any;
  name: any;
  isLoading = false;
  department: boolean = false;
  departmentId!: number;
  isEditMode = false;

  ngOnInit(): void {
    this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');
    // 1️⃣ Create form FIRST
    this.DepartmentForms = this.fb.group({
      departmentName: ['', Validators.required],
    });

    // 2️⃣ Read route param
    this.departmentId = Number(this.route.snapshot.paramMap.get('id'));

    // 3️⃣ Detect edit mode
    if (this.departmentId) {
      this.isEditMode = true;
      this.getDepartmentDetails();
    }
  }
  goBack() {
    window.history.back(); // goes to previous page
  }
  getDepartmentDetails() {
    this.service.getDepartmentDetails(this.departmentId).subscribe(
      (response: any) => {
        console.log('response', response);

        // Patch only matching fields
        this.DepartmentForms.patchValue({
          departmentName: response.data.departmentName,
        });
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }
  submitted = false;
  onSubmit() {
    this.submitted = true;
    if (this.DepartmentForms.invalid) {
      this.DepartmentForms.markAllAsTouched();
      return;
    }

    // 🔥 IMPORTANT FIX
    const formValue = this.DepartmentForms.getRawValue();
    const submittedDepartment = formValue.departmentName?.trim();

    if (!submittedDepartment) {
      return;
    }

    this.employeeService.getDepartmenttiondetail().subscribe(
      (response: any) => {
        console.log('Data', response);

        const departmentList = Array.isArray(response)
          ? response
          : response?.data || [];

        const departmentExists = departmentList.some(
          (dept: any) =>
            dept.departmentName?.toLowerCase() ===
              submittedDepartment.toLowerCase() &&
            (!this.isEditMode || dept.departmentId !== this.departmentId)
        );

        if (departmentExists) {
          Swal.fire({
            icon: 'error',
            title: 'Department already exists',
            toast: true,
            position: 'bottom-end',
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }

        // 🔁 ADD / UPDATE
        if (this.isEditMode) {
          this.service
            .updateDepartmentdetail(this.departmentId, {
              departmentName: submittedDepartment,
            })
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Department updated successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/department-list']);
            });
        } else {
          this.employeeService
            .insertdialogdepartmentdetail({
              departmentName: submittedDepartment,
            })
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Department added successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/department-list']);
            });
        }
      },
      () => {
        Swal.fire({
          icon: 'error',
          title: 'Error fetching department list',
          toast: true,
          position: 'bottom-end',
          timer: 2000,
          showConfirmButton: false,
        });
      }
    );
  }

  // insertdialogdepartmentdetail
  // updateDepartmentdetail
  //   insertDepartment() {
  //     if (this.DepartmentForms.valid) {
  //       if (!this.department) {
  //         this.isLoading = true;
  //         this.employeeService
  //           .insertdialogdepartmentdetail(this.DepartmentForms.value)
  //           .subscribe(
  //             (response) => {
  //               if (response) {
  //                 this.isLoading = false;
  //               }
  //               //if (response && response.status === 200) {
  //               if (this.fromModal) {
  //                 this.closeModals(); // ✅ Close modal if opened from another component
  //               } else {
  //                 this.router.navigate(['hrms/department-list']);
  //               }
  //               // this.matSnackBar.open('Insert successful', 'Close', {
  //               //   duration: 5000,
  //               //   horizontalPosition: 'center',
  //               //   verticalPosition: 'bottom',
  //               //   panelClass: ['snackbar-gray'],
  //               // });
  //               // } else {
  //               //   console.error('Unexpected response status:', response);
  //               //   this.matSnackBar.open('Unexpected response status', 'Close', {
  //               //     duration: 5000,
  //               //     horizontalPosition: 'center',
  //               //     verticalPosition: 'top',
  //               //   });
  //               // }
  //             },
  //             (error) => {
  //               console.error('Insert failed:', error);
  //               // this.matSnackBar.open('Insert failed', 'Close', {
  //               //   duration: 2000,
  //               //   horizontalPosition: 'center',
  //               //   verticalPosition: 'bottom',
  //               // });
  //             }
  //           );
  //       } else {
  //         this.DepartmentForms.addControl('departmentId', new FormControl('')); // Add the control
  //         this.DepartmentForms.get('departmentId')?.setValue(this.departmentId); // Set the value

  //         this.service
  //           .updateDepartmentdetail(this.departmentId, this.DepartmentForms.value)
  //           .subscribe(
  //             (response) => {
  //               // if (response && response.status === 200) {
  //               this.router.navigate(['hrms/department-list']);

  //               // this.matSnackBar.open('Update successful', 'Close', {
  //               //   duration: 5000,
  //               //   horizontalPosition: 'center',
  //               //   verticalPosition: 'bottom',
  //               //   panelClass: ['snackbar-gray'],
  //               // });
  //             },
  //             (error: any) => {
  //               console.error('Update failed:', error);
  //               // this.matSnackBar.open('Update failed', 'Close', {
  //               //   duration: 2000,
  //               //   horizontalPosition: 'center',
  //               //   verticalPosition: 'bottom',
  //               // });
  //             }
  //           );
  //       }
  //     } else {
  //       this.DepartmentForms.markAllAsTouched();
  //       // this.matSnackBar.open('Please fill in all the values.', 'Close', {
  //       //   duration: 5000,
  //       //   horizontalPosition: 'center',
  //       //   verticalPosition: 'bottom',
  //       // });
  //     }
  //   }

  cancle() {
    if (this.fromModal) {
      this.closeModals(); // ✅ Close modal if opened from another component
    } else {
      this.router.navigate(['hrms/department-list']);
    }
  }
}
