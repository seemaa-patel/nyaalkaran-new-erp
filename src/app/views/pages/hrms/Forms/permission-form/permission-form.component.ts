import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PermissionService } from 'src/app/services/hrms/permission.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-permission-form',
  templateUrl: './permission-form.component.html',
  styleUrls: ['./permission-form.component.scss'],
})
export class PermissionFormComponent implements OnInit {
  permissionForm!: FormGroup;
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  availablePermission = '02:00';
  showAvailablePermission = false;
  path: any;
  isShowDownload: boolean = false;
  buttonLabel: any;
  id: any = '';
  isEditMode = false;
  attachmentFile: any;

  constructor(
    private fb: FormBuilder,

    private service: PermissionService,
    private router: Router,
    // private matSnackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 🔹 Fetch master / dropdown data

    // 🔹 Build route path
    this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');

    // 🔹 Read route param (same as location)
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.id = id;

      if (id) {
        this.id = id;
        this.isShowDownload = false;
        this.loadEmployeeDatainEdit(id);
        this.buttonLabel = 'Update';
        this.isEditMode = true;
        // fetch existing permission details
      } else {
        this.isShowDownload = true;
        // this.bindDropdownData();
        this.buttonLabel = 'Save';
      }
    });

    // 🔹 Initialize form (same position as LocationForms)
    this.permissionForm = this.fb.group({
      permission: [''],
      date: ['', Validators.required],
      fromTime: ['', Validators.required],
      toTime: ['', Validators.required],
      reason: [''],
      attachmentFile: [null],
    });
  }

  submitted = false;

  onSubmit(): void {
    this.submitted = true;

    // ❌ Stop if form invalid
    if (this.permissionForm.invalid) {
      this.permissionForm.markAllAsTouched();
      return;
    }

    const formValue = this.permissionForm.getRawValue();

    // 🔹 Trim / validate required fields
    const permission = formValue.permission?.trim();
    const reason = formValue.reason?.trim();

    if (
      !permission ||
      !formValue.date ||
      !formValue.fromTime ||
      !formValue.toTime
    ) {
      return;
    }

    // 🔹 Build JSON payload
    const jsonData = {
      permission: permission,
      date: formValue.date,
      fromTime: formValue.fromTime + ':00',
      toTime: formValue.toTime + ':00',
      reason: reason,
    };

    // 🔹 Create FormData
    const formData = new FormData();
    formData.append(
      'hourlyPermissionData',
      new Blob([JSON.stringify(jsonData)], { type: 'application/json' })
    );

    // 🔹 Handle attachment (same logic, clean)
    const attachment = formValue.attachmentFile;

    if (attachment instanceof File) {
      formData.append('attachmentFile', attachment, attachment.name);
    } else if (this.existingAttachmentName) {
      formData.append('existingAttachmentFile', this.existingAttachmentName);
    }

    // 🔁 ADD / UPDATE (SAME FLOW AS LOCATION)
    if (this.id) {
      // ✏️ Update
      this.service.updatepermission(this.id, formData).subscribe(() => {
        Swal.fire({
          icon: 'success',
          title: 'permission updated successfully!',
          toast: true,
          position: 'bottom-end',
          timer: 2000,
          showConfirmButton: false,
        });

        this.router.navigate(['/hrms/permission-list']);
      });
    } else {
      // ➕ Create
      this.service.submitPermission(formData).subscribe(() => {
        Swal.fire({
          icon: 'success',
          title: 'Location added successfully!',
          toast: true,
          position: 'bottom-end',
          timer: 2000,
          showConfirmButton: false,
        });

        this.router.navigate(['/hrms/permission-list']);
      });
    }
  }

  onDateSelected(): void {
    this.showAvailablePermission = !!this.permissionForm.get('date')?.value;
  }

  // Auto set "To Time" 2 hours after "From Time"
  updateToTime(): void {
    const fromTime = this.permissionForm.get('fromTime')?.value;
    if (fromTime) {
      const [hours, minutes] = fromTime.split(':').map(Number);
      const fromDate = new Date();
      fromDate.setHours(hours, minutes);
      fromDate.setHours(fromDate.getHours() + 2);

      const toHours = fromDate.getHours().toString().padStart(2, '0');
      const toMinutes = fromDate.getMinutes().toString().padStart(2, '0');
      const toTime = `${toHours}:${toMinutes}`;
      this.permissionForm.patchValue({ toTime });
    }
  }
  updateFromTime(): void {
    const fromTime = this.permissionForm.get('toTime')?.value;
    if (fromTime) {
      const [hours, minutes] = fromTime.split(':').map(Number);
      const fromDate = new Date();
      fromDate.setHours(hours, minutes);
      fromDate.setHours(fromDate.getHours() + 2);

      const toHours = fromDate.getHours().toString().padStart(2, '0');
      const toMinutes = fromDate.getMinutes().toString().padStart(2, '0');
      const toTime = `${toHours}:${toMinutes}`;
      this.permissionForm.patchValue({ fromTime });
    }
  }
  // Convert 24-hour format to 12-hour format with AM/PM
  formatTo12Hour(time: string): string {
    if (!time) return '';
    let [hours, minutes] = time.split(':').map(Number);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  }
  existingAttachmentName: string | null = null;
  existingAttachmentUrl: string | null = null;
  resetForm(): void {
    this.permissionForm.reset();
    this.showAvailablePermission = false;
  }
  private loadEmployeeDatainEdit(id: string): void {
    this.service.getpermissionUpdateId(id).subscribe(
      (response: any) => {
        // ✅ Extract actual data safely
        const data = response?.data ?? response;

        if (!data) {
          console.error('No permission data found');
          return;
        }

        // ✅ Format time for input[type="time"]
        const formattedFromTime = this.formatTime(data.fromTime);
        const formattedToTime = this.formatTime(data.toTime);

        // ✅ Patch form values
        this.permissionForm.patchValue({
          permission: data.permission,
          date: data.date,
          fromTime: formattedFromTime,
          toTime: formattedToTime,
          reason: data.reason,
        });

        // ✅ Handle existing attachment
        if (data.attachmentFile) {
          const fileUrl = data.attachmentFile;
          const fileName = fileUrl.split('/').pop() || '';

          this.attachmentFile = fileName;
          this.existingAttachmentUrl = fileUrl;
          this.existingAttachmentName = fileName; // 🔥 important for submit
        }
      },
      (error) => {
        console.error('Error fetching permission data:', error);
      }
    );
  }

  private formatTime(time: string): string | null {
    if (!time) return null;

    // Handle invalid formats like "10:32:00:00"
    const parts = time.split(':').map(Number);

    // The first two parts are hours and minutes
    if (parts.length >= 2) {
      const hours = parts[0].toString().padStart(2, '0');
      const minutes = parts[1].toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }

    return null;
  }

  cancle() {
    if (this.fromModal) {
      this.closeModals(); // ✅ Close modal if opened from another component
    } else {
      this.router.navigate(['hrms/location-list']);
    }
  }

  selectedAttachFileName: string = '';
  selectedAttachFile: File | null = null;

  onAttachFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedAttachFile = file;
    this.selectedAttachFileName = file.name;

    // store name in form
    this.permissionForm.patchValue({
      aadharFilePath: file.name,
    });
  }

  removeAttachFile() {
    this.selectedAttachFile = null;
    this.selectedAttachFileName = '';

    this.permissionForm.patchValue({
      aadharFilePath: '',
    });
  }
  goBack() {
    window.history.back(); // goes to previous page
  }
}
