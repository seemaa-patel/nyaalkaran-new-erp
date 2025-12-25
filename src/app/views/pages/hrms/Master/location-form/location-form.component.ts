import { Component, HostListener } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
// import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import flatpickr from 'flatpickr';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import { LocationService } from 'src/app/services/hrms/location.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-location-form',
  templateUrl: './location-form.component.html',
  styleUrls: ['./location-form.component.scss'],
})
export class LocationFormComponent {
  closeModals!: () => void; // ✅ Define as a function
  fromModal: boolean = false; // ✅ Flag to check if called from modal
  LocationForms: FormGroup | any;
  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private service: LocationService,
    private router: Router,
    // private matSnackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}
  location: any;
  loc: boolean = false;
  locationId: any = '';

  locationList: any[] = [];
  filteredLocations: any[] = [];

  searchLocation: string = '';
  selectedLocationName: string = '';
  path: any;
  dropdownOpen: boolean = false;
  searchLocationControl = new FormControl('');
  isEditMode = false;
  ngOnInit(): void {
    this.getLocationData();
    this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.locationId = id;
      if (id) {
        this.loc = true;
        this.isEditMode = true;
        this.getLocDetails();
      }
    });
    this.LocationForms = this.fb.group({
      locationName: [''],
      addressLine1: [''],
      addressLine2: [''],
      city: [''],
      state: [''],
      country: [''],
      pinCode: ['', [Validators.minLength(6)]],
    });
    this.searchLocationControl.valueChanges.subscribe((text) => {
      const searchText = (text || '').toLowerCase();
      this.filteredLocations = this.locationList.filter((loc) =>
        loc.locationName?.toLowerCase().includes(searchText)
      );
    });
  }
  getLocationData() {
    this.service.getLocationdetail().subscribe((res: any) => {
      // If res.data exists and is array, use it; else if res is array, use it; else wrap object in array
      this.locationList = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res)
        ? res
        : [res]; // wrap single object in array

      this.filteredLocations = [...this.locationList];
    });
  }

  filterLocation() {
    const text = this.searchLocation.toLowerCase();
    this.filteredLocations = this.locationList.filter((x) =>
      x.locationName.toLowerCase().includes(text)
    );
  }

  // Select item
  selectLocation(item: any) {
    this.LocationForms.patchValue({ locationName: item.locationName });
    this.closeDropdown();
  }

  // Add New Location
  openAddNewLocation() {
    Swal.fire({
      title: 'Add New Location',
      input: 'text',
      inputPlaceholder: 'Enter Location Name',
      showCancelButton: true,
      confirmButtonText: 'Save',
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        let newLocation = { locationName: result.value };
        this.locationList.push(newLocation);
        this.filteredLocations = [...this.locationList];

        // Auto select new location
        this.selectedLocationName = result.value;
        this.LocationForms.patchValue({ locationName: result.value });
      }
    });
  }

  getLocDetails() {
    this.service.getLocationDetails(this.locationId).subscribe(
      (response) => {
        console.log('response', response);
        this.LocationForms.patchValue(response.data);
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }
  submitted = false;

  onSubmit() {
    this.submitted = true;

    // if (this.LocationForms.invalid) {
    //   this.LocationForms.markAllAsTouched();
    //   return;
    // }

    const formValue = this.LocationForms.getRawValue();
    const submittedLocation = formValue.locationName?.trim();

    if (!submittedLocation) {
      return;
    }

    this.employeeService.getLocationdetail().subscribe(
      (response: any) => {
        const locationList = Array.isArray(response)
          ? response
          : response?.data || [];

        const locationExists = locationList.some(
          (loc: any) =>
            loc.locationName?.toLowerCase() ===
              submittedLocation.toLowerCase() &&
            (!this.isEditMode || loc.locationId !== this.locationId)
        );

        if (locationExists) {
          Swal.fire({
            icon: 'error',
            title: 'Location already exists',
            toast: true,
            position: 'bottom-end',
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }

        // 🔁 ADD / UPDATE (SAME AS DESIGNATION)
        if (this.isEditMode) {
          const payload = {
            locationId: this.locationId,
            ...this.LocationForms.getRawValue(), // ✅ IMPORTANT
            locationName: submittedLocation,
          };
          this.service
            .updateLocationdetail(this.locationId, payload)
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Location updated successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/location-list']);
            });
        } else {
          this.employeeService
            .insertdialogLocationdetail(this.LocationForms.value)
            .subscribe(() => {
              Swal.fire({
                icon: 'success',
                title: 'Location added successfully!',
                toast: true,
                position: 'bottom-end',
                timer: 2000,
                showConfirmButton: false,
              });

              this.router.navigate(['/hrms/location-list']);
            });
        }
      },
      () => {
        Swal.fire({
          icon: 'error',
          title: 'Error fetching location list',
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
      this.router.navigate(['hrms/location-list']);
    }
  }

  goBack() {
    window.history.back(); // goes to previous page
  }

  // Toggle dropdown visibility
  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  // Close dropdown (after selecting item)
  closeDropdown() {
    this.dropdownOpen = false;
  }
  // CLOSE dropdown if clicked outside
  @HostListener('document:click', ['$event'])
  clickOutside(event: any) {
    const target = event.target;
    const dropdown = document.querySelector('.custom-dropdown');
    if (dropdown && !dropdown.contains(target)) {
      this.closeDropdown();
    }
  }
  ngAfterViewInit() {
    flatpickr('#myDatePicker', {
      dateFormat: 'Y-m-d', // format to save in form
      altInput: true, // nicer display
      altFormat: 'F j, Y', // e.g., January 1, 2025
      allowInput: true,
      monthSelectorType: 'dropdown',
      enableTime: false,
    });
  }
}
