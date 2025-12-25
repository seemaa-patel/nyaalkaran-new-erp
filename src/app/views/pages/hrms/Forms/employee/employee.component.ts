import { Component, HostListener, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import { LocationService } from 'src/app/services/hrms/location.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  EmployeeForms: FormGroup | any;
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
    
  
    searchLocation: string = "";
    selectedLocationName: string = "";
   path: any;
  dropdownOpen: boolean = false;
submitted = false;





  // DROPDOWN VARIABLES
locationDropdownOpen = false;
locationList: any[] = [];
filteredLocations: any[] = [];

searchLocationControl = new FormControl('');
userId: any;
employeeId:any;
empId: any;
idForAdditionalForm: any;
additionalDisable:boolean = true;
  ngOnInit(): void {
      this.route.queryParamMap.subscribe(params => {
        const idForAdditionalForm = params.get('empId');
        console.log(params.get('empId'));
        this.idForAdditionalForm = idForAdditionalForm;
  });
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.employeeId = id;
      this.userId = id;
      this.empId = id;
      if (id) {
        this.getEmployeeDetails(id);
      }
      else
      {
        this.getEmloyeeIdforNewJoiner();
        this.openCards.newJoiningDetails = true;
        this.openCards.personalDocuments = false;
        this.openCards.previousOrganizationDetails = false;
        this.openCards.educationDetails = false;
        this.openCards.declarationDetails = false;
        this.openCards.currentAddress = false;
        this.openCards.permanentAddress = false;
      }
    
    });


    this.getLocationData();
    this.getDesignationsdetail();
    this.getDepartmenttiondetail();
    this.getRepotingTodetail();
      this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');
     this.EmployeeForms = this.fb.group({

// stage 1 start
      employeeId: [this.employeeId, Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      middleName: ['',Validators.required],
      email: [''],
      gender: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      locationId: ['', Validators.required],
      designationId: ['', Validators.required],
      punchingCode: [''],
      joiningDate: [
        '',
        [Validators.required, Validators.pattern(/^\S*$/)],
      ],
      salaryMonthly: [null],
      departmentId: ['', Validators.required],
      reportingManagerId: [''],
      employeeStatusCode: ['', Validators.required],
      annexureCode: [''],
      exitDate: [''],
      bloodGroup: [''],
      birthDate: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      officeNumber: [''],
      aadharCardNo: ['', Validators.required],
      aadharFilePath: [null],
      photoFilePath: [null],
      leaveBalance: [null],
// stage 1 end
      

// Address details fields start
      currentAddressLine1: [''],
      currentAddressLine2: [''],
      currentCity: [''],
      currentState: [''],
      currentZipCode: [''],
      currentCountry: [''],
      copyToPermanentAddress: [false],
      permanentAddressLine1: [''],
      permanentAddressLine2: [''],
      permanentCity: [''],
      permanentState: [''],
      permanentZipCode: [''],
      permanentCountry: [''],
// Address details fields end



      //PERSONAL DOCUMENTS FIELDS
      // pERSONALDOCUMENTSAadharCardDoc: [null],
      pfUanNumber: [''],
      panNumber: [''],
      panCardFileNamePath: [null],
      drivingLicenseNo: [''],
      licenseFile: [null],
      fitnessCertificateFile: [null],
      policeVerificationFile: [null],
      gratuityNominationFile: [null],

      //PREVIOUS ORGANIZATION DETAILS FIELDS
      organizationName: [''],
      designation: [''],
      startDate: [''],
      endDate: [''],
      annualCtc: [null],
      relievingLetter: [null],
      bankStatement: [null],
      experienceLetter: [null],
      resignationLetter: [null],

      //DECLARATION FIELDS
      declarationDate: ['', Validators.required],
      declarationLocation: ['', Validators.required],
      signatureFile: [null],
      educationDetailsList: this.fb.array([]),
      empBankDetailsList: this.fb.array([]),
      hasDependents: [false],
      dependentDetailsList: this.fb.array([]),

    });
      this.searchLocationControl.valueChanges.subscribe(text => {
    const searchText = (text || '').toLowerCase();

    this.filteredLocations = this.locationList.filter(loc =>
      loc.locationName?.toLowerCase().includes(searchText)
    );
  });
  this.searchDesignationControl.valueChanges.subscribe(text => {
    const searchText = (text || '').toLowerCase();

    this.filteredDesignations = this.designationList.filter(d =>
      d.designationName?.toLowerCase().includes(searchText)
    );
  });
  this.searchDepartmentControl.valueChanges.subscribe(text => {
    const searchText = (text || '').toLowerCase();

    this.filteredDepartments = this.departmentList.filter(dep =>
      dep.departmentName?.toLowerCase().includes(searchText)
    );
  });

  this.searchReportingControl.valueChanges.subscribe(text => {
    const searchText = (text || '').toLowerCase();

    this.filteredReportingManagers = this.reportingManagerList.filter(rm =>
      (rm.reportingToName || rm.employeeName || rm.fullName || '').toLowerCase().includes(searchText)
    );
  });

   this.searchStatusControl.valueChanges.subscribe(text => {
    const val = (text || '').toLowerCase();
    this.filteredStatus = this.statusList.filter(x =>
      x.name.toLowerCase().includes(val)
    );
  });

    this.searchGenderControl.valueChanges.subscribe(text => {
    const val = (text || '').toLowerCase();
    this.filteredGenders = this.genderList.filter(x =>
      x.name.toLowerCase().includes(val)
    );
  });
   this.searchMaritalControl.valueChanges.subscribe(text => {
    const value = (text || '').toLowerCase();
    this.filteredMaritalStatuses = this.maritalStatusList.filter(x =>
      x.name.toLowerCase().includes(value)
    );
  });
    this.searchBloodControl.valueChanges.subscribe(text => {
    const value = (text || "").toLowerCase();
    this.filteredBloodGroups = this.bloodGroupList.filter(x =>
      x.name.toLowerCase().includes(value)
    );
  });
  // Search Filter
this.searchCountryControl.valueChanges.subscribe(text => {
  const value = (text || "").toLowerCase();
  this.filteredCountryList = this.countryList.filter(x =>
    x.name.toLowerCase().includes(value)
  );
});
// Search Filter
this.searchPermCountryControl.valueChanges.subscribe(text => {
  const value = (text || "").toLowerCase();
  this.filteredPermCountryList = this.permCountryList.filter(x =>
    x.name.toLowerCase().includes(value)
  );
});

  }
getEmloyeeIdforNewJoiner()
{
  this.employeeService.getNewJoinerEmployeeId().subscribe((res: any) => { 
    this.EmployeeForms.patchValue({
      employeeId: res.data.employeeId
    });
  });
}
  getEmployeeDetails(id:any)
  {
    this.employeeService.getEmployeeById(id).subscribe((res: any) => {
      console.log('Employee Details:', res);
      if(res.data.employeeId)
      {
      this.additionalDisable = false;
      }

       if (res.data.address?.copyToPermanentAddress) {
      this.EmployeeForms.get('copyToPermanentAddress').setValue(true);
      this.EmployeeForms.patchValue({
        permanentAddressLine1: this.EmployeeForms.get('currentAddressLine1').value,
        permanentAddressLine2: this.EmployeeForms.get('currentAddressLine2').value,
        permanentCity: this.EmployeeForms.get('currentCity').value,
        permanentState: this.EmployeeForms.get('currentState').value,
        permanentZipCode: this.EmployeeForms.get('currentZipCode').value,
        permanentCountry: this.EmployeeForms.get('currentCountry').value,
      });
      this.selectedPermCountryName = this.EmployeeForms.get('currentCountry').value;
      this.EmployeeForms.get('permanentAddressLine1').disable();
      this.EmployeeForms.get('permanentAddressLine2').disable();
      this.EmployeeForms.get('permanentCity').disable();
      this.EmployeeForms.get('permanentState').disable();
      this.EmployeeForms.get('permanentZipCode').disable();
      this.EmployeeForms.get('permanentCountry').disable();
    } else {
      this.EmployeeForms.get('copyToPermanentAddress').setValue(false);
      this.EmployeeForms.patchValue({
        permanentAddressLine1: '',
        permanentAddressLine2: '',
        permanentCity: '',
        permanentState: '',
        permanentZipCode: '',
        permanentCountry: '',
      });
      this.selectedPermCountryName = "";
      this.EmployeeForms.get('permanentAddressLine1').enable();
      this.EmployeeForms.get('permanentAddressLine2').enable();
      this.EmployeeForms.get('permanentCity').enable();
      this.EmployeeForms.get('permanentState').enable();
      this.EmployeeForms.get('permanentZipCode').enable();
      this.EmployeeForms.get('permanentCountry').enable();
    }


      this.EmployeeForms.patchValue(res.data.documents);
      this.EmployeeForms.patchValue(res.data.educations);
      this.EmployeeForms.patchValue(res.data.previousOrganization);
      this.EmployeeForms.patchValue(res.data.bankDetails);
      this.EmployeeForms.patchValue(res.data.declaration);
      this.patchBankDetails(res.data.bankDetails);
      this.EmployeeForms.patchValue(res.data.address);
      this.EmployeeForms.patchValue(res.data);
    });
  }
  goBack() {
    window.history.back();  // goes to previous page
}
patchBankDetails(list: any[] = []) {
  this.empBankDetailsList.clear();
  list.forEach(v =>
    this.empBankDetailsList.push(this.fb.group({
      id: [v.id],
      accountHolderName: [v.accountHolderName],
      bankName: [v.bankName],
      accountNumber: [v.accountNumber],
      ifsc: [v.ifsc],
      branch: [v.branch],
      bankPassbookFilePath: [v.bankPassbookFilePath]
    }))
  );
}

onSubmit() {
  this.submitted = true;

  // if (this.EmployeeForms.invalid) {
  //   this.markFormGroupTouched(this.EmployeeForms);
  //   return;
  // }

  // 🔹 Pick ONLY Stage-1 fields

  const data = this.EmployeeForms.getRawValue();

  const newJoineeEmpData = {
    employeeId: data.employeeId,
    firstName: data.firstName,
    middleName: data.middleName,
    lastName: data.lastName,
    email: data.email,
    gender: data.gender,
    maritalStatus: data.maritalStatus,
    locationId: data.locationId,
    designationId: data.designationId,
    punchingCode: data.punchingCode,
    joiningDate: data.joiningDate,
    salaryMonthly: data.salaryMonthly,
    departmentId: data.departmentId,
    reportingManagerId: data.reportingManagerId,
    employeeStatusCode: data.employeeStatusCode,
    annexureCode: data.annexureCode,
    exitDate: data.exitDate,
    bloodGroup: data.bloodGroup,
    birthDate: data.birthDate,
    mobileNumber: data.mobileNumber,
    officeNumber: data.officeNumber,
    aadharCardNo: data.aadharCardNo,
    leaveBalance: data.leaveBalance
  };

  const formData = new FormData();

  // 🔹 JSON
formData.append(
    'newJoineeEmpData',
    new Blob(
      [JSON.stringify(newJoineeEmpData)],
      { type: 'application/json' }
    )
  );

  // 🔹 Files (from your existing handlers)
  if (this.selectedAadharFile) {
    formData.append('aadharFile', this.selectedAadharFile);
  }

  if (this.selectedEmployeePhotoFile) {
    formData.append('photoFile', this.selectedEmployeePhotoFile);
  }

  // 🔹 API Call
  this.employeeService.onInsertforofficeuseonly(
    formData
  ).subscribe({
    next: (res) => {
      console.log('Saved Successfully', res);
      Swal.fire({
        title: 'Success!',
        text: 'Employee details saved successfully.',
        icon: 'success',
        confirmButtonText: 'OK'
      });
      this.userId  = res.data.employeeId;
      this.additionalDisable = false;
    },
    error: err => console.error('Save Failed', err)
  });

}
get bankDetailsFA() {
  return this.EmployeeForms.get('bankDetails') as FormArray;
}

onSubmitSave()
{
    this.submitted = true;

    const data  = this.EmployeeForms.getRawValue();
const copyTo = this.EmployeeForms.get('copyToPermanentAddress').value;
    const addressData:any = {
      currentAddressLine1: data.currentAddressLine1,
      currentAddressLine2: data.currentAddressLine2,
      currentCity: data.currentCity,
      currentState: data.currentState,
      currentZipCode: data.currentZipCode,
      currentCountry: data.currentCountry,
      copyToPermanentAddress: copyTo,
      permanentAddressLine1: data.permanentAddressLine1,
      permanentAddressLine2: data.permanentAddressLine2,
      permanentCity: data.permanentCity,
      permanentState: data.permanentState,
      permanentZipCode: data.permanentZipCode,
      permanentCountry: data.permanentCountry
    };



    this.employeeService.onInsertAddressLatest(this.userId, addressData).subscribe({
    next: res => console.log('Address Saved Successfully', res),
    error: err => console.error('Address Save Failed', err)
  });

}

onSubmitSaveBankDetails() {
  this.submitted = true;

  const bank = this.EmployeeForms.value.empBankDetailsList[0];

  // 🔹 BACKEND EXPECTS LIST
  const bankDetailsData = [
    {
      accountHolderName: bank.accountHolderName,
      bankName: bank.bankName,
      accountNumber: bank.accountNumber,
      ifsc: bank.ifsc,
      branch: bank.branch
    }
  ];

  const formData = new FormData();

  // 🔹 JSON ARRAY
  formData.append(
    'bankDetails',
    new Blob(
      [JSON.stringify(bankDetailsData)],
      { type: 'application/json' }
    )
  );

  // 🔹 File
  if (bank.passbookFile) {
    formData.append('passbookFiles', bank.passbookFile);
  }

  this.employeeService
    .onInsertBankDetails(this.userId, formData)
    .subscribe({
      next: res => {
        console.log('Bank Details Saved Successfully', res);
        Swal.fire('Success', 'Bank details saved successfully', 'success');
      },
      error: err => console.error('Bank Details Save Failed', err)
    });
}
onSubmitSaveEducationDetails() {
  this.submitted = true;

  const education = this.EmployeeForms.value.educationDetailsList[0];

  // 🔹 BACKEND EXPECTS LIST
  const educationDetailsData = [
    {
      qualificationType: education.qualificationType,
      courseName: education.courseName,
      percentage: education.percentage,
      startDate: education.startDate,
      endDate: education.endDate,
      institute: education.institute
    }
  ];

  const formData = new FormData();

  // 🔹 KEY NAME must match backend (@RequestPart)
  formData.append(
    'educations',
    new Blob(
      [JSON.stringify(educationDetailsData)],
      { type: 'application/json' }
    )
  );

  // 🔹 (Optional) File support later
  // if (education.certificateFile) {
  //   formData.append('educationFiles', education.certificateFile);
  // }

  this.employeeService
    .onInsertEducationDetails(this.userId, formData)
    .subscribe({
      next: (res) => {
        console.log('Education Details Saved Successfully', res);
        Swal.fire('Success', 'Education details saved successfully', 'success');
      },
      error: err => console.error('Education Details Save Failed', err)
    });
}
onSubmitSavePersonalDocuments() {

  const employeeId = this.employeeId; // from route

  const documentFields = {
    pfUanNumber: this.EmployeeForms.value.pfUanNumber,
    panNumber: this.EmployeeForms.value.panNumber,
    drivingLicense: this.EmployeeForms.value.drivingLicense
  };

  const formData = new FormData();

  // ✅ JSON field (same as Postman pm.variables.set)
  formData.append(
    'documentFields',
    new Blob([JSON.stringify(documentFields)], { type: 'application/json' })
  );

  // ✅ Files (keys MUST match backend)
  if (this.selectedPanFile) {
    formData.append('panFile', this.selectedPanFile);
  }

  if (this.selectedLicenseFile) {
    formData.append('licenseFile', this.selectedLicenseFile);
  }

  if (this.selectedFitnessCertFile) {
    formData.append('fitnessCertificateFile', this.selectedFitnessCertFile);
  }

  if (this.selectedPoliceVerificationFile) {
    formData.append('policeVerificationFile', this.selectedPoliceVerificationFile);
  }

  if (this.selectedGratuityNominationFile) {
    formData.append('gratuityNominationFile', this.selectedGratuityNominationFile);
  }

  this.employeeService
    .onInsertPersonalDocuments(employeeId, formData)
    .subscribe({
      next: (res) => {
        console.log('Documents updated', res);
      },
      error: (err) => {
        console.error('Upload failed', err);
      }
    });
}
onSubmitSaveDeclarationDetails()
{
    const employeeId = this.employeeId; // from route

  const documentFields = {
    declarationDate: this.EmployeeForms.value.declarationDate,
    declarationLocation: this.EmployeeForms.value.declarationLocation
  };

  const formData = new FormData();

  // ✅ JSON field (same as Postman pm.variables.set)
  formData.append(
    'declaration',
    new Blob([JSON.stringify(documentFields)], { type: 'application/json' })
  );

  // ✅ Files (keys MUST match backend)
  if (this.selectedSignatureFile) {
    formData.append('signatureFile', this.selectedSignatureFile);
  }


  this.employeeService
    .onInsertSignatureDocuments(employeeId, formData)
    .subscribe({
      next: (res) => {
        console.log('Documents updated', res);
      },
      error: (err) => {
        console.error('Upload failed', err);
      }
    });
  
}
onSubmitSavePreviousOrganizationDetails()
{
    const employeeId = this.employeeId; // from route

  const previousOrgFields = {
    organizationName: this.EmployeeForms.value.organizationName,
    designation: this.EmployeeForms.value.designation,
    startDate: this.EmployeeForms.value.startDate,
    endDate: this.EmployeeForms.value.endDate,
    annualCtc: this.EmployeeForms.value.annualCtc
  };

  const formData = new FormData();

  // ✅ JSON field (same as Postman pm.variables.set)
  formData.append(
    'previousOrganizationFields',
    new Blob([JSON.stringify(previousOrgFields)], { type: 'application/json' })
  );

  // ✅ Files (keys MUST match backend)
  if (this.selectedRelievingLetterFile) {
    formData.append('relievingLetter', this.selectedRelievingLetterFile);
  }

  if (this.selectedBankStatementFile) {
    formData.append('bankStatement', this.selectedBankStatementFile);
  }

  if (this.selectedExperienceLetterFile) {
    formData.append('experienceLetter', this.selectedExperienceLetterFile);
  }

  if (this.selectedResignationLetterFile) {
    formData.append('resignationLetter', this.selectedResignationLetterFile);
  }

  this.employeeService
    .onInsertPreviousOrganizationDetails(employeeId, formData)
    .subscribe({
      next: (res) => {
        console.log('Previous Org Details updated', res);
      },
      error: (err) => {
        console.error('Upload failed', err);
      }
    });

}


markFormGroupTouched(formGroup: FormGroup | FormArray) {
  Object.values(formGroup.controls).forEach(control => {
    if (control instanceof FormControl) {
      control.markAsTouched();
      control.markAsDirty();
    } 
    else if (control instanceof FormGroup || control instanceof FormArray) {
      this.markFormGroupTouched(control);
    }
  });
}

@HostListener('document:click', ['$event'])
clickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement;

  // if click is inside any custom dropdown, do nothing
  if (target.closest('.custom-dropdown')) {
    return;
  }
  this.markDropdownTouched();

  // otherwise close ALL dropdowns
  this.closeAllDropdowns();
}
markDropdownTouched() {
  if (this.genderDropdownOpen) {
    this.EmployeeForms.get('gender')?.markAsTouched();
  }

  if (this.maritalDropdownOpen) {
    this.EmployeeForms.get('marritalStatus')?.markAsTouched();
  }

  if (this.locationDropdownOpen) {
    this.EmployeeForms.get('empLocationId')?.markAsTouched();
  }

  if (this.designationDropdownOpen) {
    this.EmployeeForms.get('designationId')?.markAsTouched();
  }

  if (this.departmentDropdownOpen) {
    this.EmployeeForms.get('departmentId')?.markAsTouched();
  }

  if (this.reportingDropdownOpen) {
    this.EmployeeForms.get('empReportingManagerId')?.markAsTouched();
  }

  if (this.statusDropdownOpen) {
    this.EmployeeForms.get('empStatusCode')?.markAsTouched();
  }

  if (this.bloodDropdownOpen) {
    this.EmployeeForms.get('bloodGroup')?.markAsTouched();
  }
}

closeAllDropdowns() {
  this.maritalDropdownOpen = false;
  this.locationDropdownOpen = false;
  this.designationDropdownOpen = false;

  this.genderDropdownOpen = false;
  this.bloodDropdownOpen = false;
  this.statusDropdownOpen = false;
  this.departmentDropdownOpen = false;
  this.reportingDropdownOpen = false;
}

closeDropdown() {
  this.dropdownOpen = false;
}




toggleLocationDropdown() {
    this.closeAllDropdowns();
  this.locationDropdownOpen = !this.locationDropdownOpen;
}
closeLocationDropdown() {
  this.locationDropdownOpen = false;
}
getLocationData() {
  this.employeeService.getLocationdetail().subscribe(
    (response: any) => {
      this.locationList = Array.isArray(response.data) ? response.data : [response];
      this.filteredLocations = [...this.locationList];
    },
    (error) => {
      console.error('Error loading locations:', error);
    }
  );
}
selectLocation(item: any) {
  this.EmployeeForms.patchValue({ locationId: item.locationId });
  this.closeLocationDropdown();
}
openAddNewLocation() {
  Swal.fire({
    title: "Add New Location",
    input: "text",
    inputPlaceholder: "Enter Location Name",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      let newLocation = {
        locationId: 0,
        locationName: result.value
      };

      this.locationList.push(newLocation);
      this.filteredLocations = [...this.locationList];

      this.EmployeeForms.patchValue({ locationId: result.value });
    }
  });
}




// -------------------
// Designation Dropdown
// -------------------
designationList: any[] = [];
filteredDesignations: any[] = [];

designationDropdownOpen = false;
searchDesignationControl = new FormControl('');
selectedDesignationName = "";

toggleDesignationDropdown() {
    this.closeAllDropdowns();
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
  this.EmployeeForms.patchValue({
    designationId: item.designationId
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

      this.EmployeeForms.patchValue({
        designationId: newItem.designationId
      });
    }
  });
}






// -------------------
// Department Dropdown
// -------------------
departmentList: any[] = [];
filteredDepartments: any[] = [];

departmentDropdownOpen = false;
searchDepartmentControl = new FormControl('');
selectedDepartmentName = "";

toggleDepartmentDropdown() {
  this.closeAllDropdowns();
  this.departmentDropdownOpen = !this.departmentDropdownOpen;
}

closeDepartmentDropdown() {
  this.departmentDropdownOpen = false;
}

// API Call
getDepartmenttiondetail() {
  this.employeeService.getDepartmenttiondetail().subscribe(
    (response) => {
      this.departmentList = Array.isArray(response.data) ? response.data : [response];
      this.filteredDepartments = [...this.departmentList];
    },
    (error) => {
      console.error('Failed to load departments:', error);
    }
  );
}

// Select Item
selectDepartment(item: any) {
  this.selectedDepartmentName = item.departmentName;

  this.EmployeeForms.patchValue({
    departmentId: item.departmentId
  });

  this.closeDepartmentDropdown();
}

// Add New Department
openAddNewDepartment() {
  Swal.fire({
    title: "Add New Department",
    input: "text",
    inputPlaceholder: "Enter Department Name",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const newItem = {
        departmentId: 0,
        departmentName: result.value
      };

      this.departmentList.push(newItem);
      this.filteredDepartments = [...this.departmentList];

      this.selectedDepartmentName = result.value;

      this.EmployeeForms.patchValue({
        empDeptId: newItem.departmentId
      });
    }
  });
}





// ---------------------------
// Reporting Manager Dropdown
// ---------------------------
reportingManagerList: any[] = [];
filteredReportingManagers: any[] = [];

reportingDropdownOpen = false;
searchReportingControl = new FormControl('');
selectedReportingManagerName = "";

toggleReportingDropdown() {
  this.closeAllDropdowns();
  this.reportingDropdownOpen = !this.reportingDropdownOpen;
}

closeReportingDropdown() {
  this.reportingDropdownOpen = false;
}

// API Call
getRepotingTodetail() {
  this.employeeService.getRepotingTodetail().subscribe(
    (response) => {
      this.reportingManagerList = Array.isArray(response.data) ? response.data : [response];
      this.filteredReportingManagers = [...this.reportingManagerList];
    },
    (error) => {
      console.error('Reporting Manager API failed:', error);
    }
  );
}

// Select Reporting Manager
selectReportingManager(item: any) {
  this.selectedReportingManagerName = item.reportingToName || item.employeeName || item.fullName || 'Manager';

  this.EmployeeForms.patchValue({
    reportingManagerId: item.empId || item.employeeId || item.id
  });

  this.closeReportingDropdown();
}

// Add New Reporting Manager
openAddNewReportingManager() {
  Swal.fire({
    title: "Add New Reporting Manager",
    input: "text",
    inputPlaceholder: "Enter Manager Name",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const newItem = {
        empId: 0,
        empName: result.value
      };

      this.reportingManagerList.push(newItem);
      this.filteredReportingManagers = [...this.reportingManagerList];

      this.selectedReportingManagerName = result.value;

      this.EmployeeForms.patchValue({
        empReportingManagerId: newItem.empId
      });
    }
  });
}





statusList: any[] = [
  { id: "1", name: "Active" },
  { id: "2", name: "Terminated" },
  { id: "3", name: "Resigned" },
  { id: "4", name: "Deceased" },
  { id: "5", name: "OnContract" },
  { id: "6", name: "Retired" }
];

filteredStatus: any[] = [...this.statusList];

statusDropdownOpen = false;
searchStatusControl = new FormControl('');
selectedStatusName = "";

toggleStatusDropdown() {
  this.closeAllDropdowns();
  this.statusDropdownOpen = !this.statusDropdownOpen;
}

closeStatusDropdown() {
  this.statusDropdownOpen = false;
}
// Select Status
selectStatus(item: any) {
  this.selectedStatusName = item.name;

  this.EmployeeForms.patchValue({
    employeeStatusCode: item.id
  });

  this.closeStatusDropdown();
}

// Add New Status
openAddNewStatus() {
  Swal.fire({
    title: "Add New Status",
    input: "text",
    inputPlaceholder: "Enter Status",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {

      // Create new custom item
      const newItem = {
        id: (this.statusList.length + 1).toString(),
        name: result.value
      };

      this.statusList.push(newItem);
      this.filteredStatus = [...this.statusList];

      this.selectedStatusName = result.value;

      this.EmployeeForms.patchValue({
        empStatusCode: newItem.id
      });
    }
  });
}






// ----------------------
// Gender Dropdown
// ----------------------
genderList: any[] = [
  { id: "male", name: "male" },
  { id: "female", name: "female" },
  { id: "other", name: "Other" }
];

filteredGenders: any[] = [...this.genderList];

genderDropdownOpen = false;
searchGenderControl = new FormControl('');
selectedGenderName = "";

toggleGenderDropdown() {
    this.closeAllDropdowns();
  this.genderDropdownOpen = !this.genderDropdownOpen;
}

closeGenderDropdown() {
  this.genderDropdownOpen = false;
}



// Select Gender
selectGender(item: any) {
  this.selectedGenderName = item.name;

  this.EmployeeForms.patchValue({
    gender: item.id
  });

  this.closeGenderDropdown();
}

// Add New Gender
openAddNewGender() {
  Swal.fire({
    title: "Add New Gender",
    input: "text",
    inputPlaceholder: "Enter Gender",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {

      // Create new gender item
      const newItem = {
        id: result.value.toLowerCase().replace(/\s+/g, '_'),
        name: result.value
      };

      this.genderList.push(newItem);
      this.filteredGenders = [...this.genderList];

      this.selectedGenderName = result.value;

      this.EmployeeForms.patchValue({
        gender: newItem.id
      });
    }
  });
}



// ----------------------
// Marital Status Dropdown
// ----------------------
maritalStatusList: any[] = [
  { id: "married", name: "Married" },
  { id: "unmarried", name: "Unmarried" }
];

filteredMaritalStatuses: any[] = [...this.maritalStatusList];

maritalDropdownOpen = false;
searchMaritalControl = new FormControl('');
selectedMaritalStatusName = "";

toggleMaritalDropdown() {
    this.closeAllDropdowns();
  this.maritalDropdownOpen = !this.maritalDropdownOpen;
}

closeMaritalDropdown() {
  this.maritalDropdownOpen = false;
}



// Select
selectMaritalStatus(item: any) {
  this.selectedMaritalStatusName = item.name;

  this.EmployeeForms.patchValue({
    maritalStatus: item.id
  });

  this.closeMaritalDropdown();
}

// Add New
openAddNewMaritalStatus() {
  Swal.fire({
    title: "Add New Marital Status",
    input: "text",
    inputPlaceholder: "Enter Marital Status",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {

      const newItem = {
        id: result.value.toLowerCase().replace(/\s+/g, '_'),
        name: result.value
      };

      this.maritalStatusList.push(newItem);
      this.filteredMaritalStatuses = [...this.maritalStatusList];

      this.selectedMaritalStatusName = result.value;

      this.EmployeeForms.patchValue({
        marritalStatus: newItem.id
      });
    }
  });
}





// ----------------------
// Blood Group Dropdown
// ----------------------
bloodGroupList: any[] = [
  { id: "A+", name: "A+" },
  { id: "O+", name: "O+" },
  { id: "B+", name: "B+" },
  { id: "AB+", name: "AB+" },
  { id: "A-", name: "A-" },
  { id: "O-", name: "O-" },
  { id: "B-", name: "B-" },
  { id: "AB-", name: "AB-" }
];

filteredBloodGroups: any[] = [...this.bloodGroupList];

bloodDropdownOpen = false;
searchBloodControl = new FormControl('');
selectedBloodGroupName = "";

toggleBloodDropdown() {
    this.closeAllDropdowns();
  this.bloodDropdownOpen = !this.bloodDropdownOpen;
}

closeBloodDropdown() {
  this.bloodDropdownOpen = false;
}


// Select
selectBloodGroup(item: any) {
  this.selectedBloodGroupName = item.name;

  this.EmployeeForms.patchValue({
    bloodGroup: item.id
  });

  this.closeBloodDropdown();
}

// Add New
openAddNewBloodGroup() {
  Swal.fire({
    title: "Add New Blood Group",
    input: "text",
    inputPlaceholder: "Enter Blood Group",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const newItem = {
        id: result.value,
        name: result.value
      };

      this.bloodGroupList.push(newItem);
      this.filteredBloodGroups = [...this.bloodGroupList];

      this.selectedBloodGroupName = result.value;

      this.EmployeeForms.patchValue({
        bloodGroup: newItem.id
      });
    }
  });
}


// ----------------------
// Country Dropdown
// ----------------------
countryList: any[] = [
  { id: "afghanistan", name: "Afghanistan" },
  { id: "albania", name: "Albania" },
  { id: "algeria", name: "Algeria" },
  { id: "andorra", name: "Andorra" },
  { id: "angola", name: "Angola" },
  { id: "antigua-and-barbuda", name: "Antigua and Barbuda" },
  { id: "argentina", name: "Argentina" },
  { id: "armenia", name: "Armenia" },
  { id: "australia", name: "Australia" },
  { id: "austria", name: "Austria" },
  { id: "azerbaijan", name: "Azerbaijan" },
  { id: "bahamas", name: "Bahamas" },
  { id: "bahrain", name: "Bahrain" },
  { id: "bangladesh", name: "Bangladesh" },
  { id: "barbados", name: "Barbados" },
  { id: "belarus", name: "Belarus" },
  { id: "belgium", name: "Belgium" },
  { id: "belize", name: "Belize" },
  { id: "benin", name: "Benin" },
  { id: "bhutan", name: "Bhutan" },
  { id: "bolivia", name: "Bolivia" },
  { id: "bosnia-and-herzegovina", name: "Bosnia and Herzegovina" },
  { id: "botswana", name: "Botswana" },
  { id: "brazil", name: "Brazil" },
  { id: "brunei", name: "Brunei" },
  { id: "bulgaria", name: "Bulgaria" },
  { id: "burkina-faso", name: "Burkina Faso" },
  { id: "burundi", name: "Burundi" },
  { id: "cabo-verde", name: "Cabo Verde" },
  { id: "cambodia", name: "Cambodia" },
  { id: "cameroon", name: "Cameroon" },
  { id: "canada", name: "Canada" },
  { id: "central-african-republic", name: "Central African Republic" },
  { id: "chad", name: "Chad" },
  { id: "chile", name: "Chile" },
  { id: "china", name: "China" },
  { id: "colombia", name: "Colombia" },
  { id: "comoros", name: "Comoros" },
  { id: "congo", name: "Congo" },
  { id: "costa-rica", name: "Costa Rica" },
  { id: "croatia", name: "Croatia" },
  { id: "cuba", name: "Cuba" },
  { id: "cyprus", name: "Cyprus" },
  { id: "czech-republic", name: "Czech Republic" },
  { id: "denmark", name: "Denmark" },
  { id: "djibouti", name: "Djibouti" },
  { id: "dominica", name: "Dominica" },
  { id: "dominican-republic", name: "Dominican Republic" },
  { id: "east-timor", name: "East Timor" },
  { id: "ecuador", name: "Ecuador" },
  { id: "egypt", name: "Egypt" },
  { id: "el-salvador", name: "El Salvador" },
  { id: "equatorial-guinea", name: "Equatorial Guinea" },
  { id: "eritrea", name: "Eritrea" },
  { id: "estonia", name: "Estonia" },
  { id: "eswatini", name: "Eswatini" },
  { id: "ethiopia", name: "Ethiopia" },
  { id: "fiji", name: "Fiji" },
  { id: "finland", name: "Finland" },
  { id: "france", name: "France" },
  { id: "gabon", name: "Gabon" },
  { id: "gambia", name: "Gambia" },
  { id: "georgia", name: "Georgia" },
  { id: "germany", name: "Germany" },
  { id: "ghana", name: "Ghana" },
  { id: "greece", name: "Greece" },
  { id: "grenada", name: "Grenada" },
  { id: "guatemala", name: "Guatemala" },
  { id: "guinea", name: "Guinea" },
  { id: "guinea-bissau", name: "Guinea-Bissau" },
  { id: "guyana", name: "Guyana" },
  { id: "haiti", name: "Haiti" },
  { id: "honduras", name: "Honduras" },
  { id: "hungary", name: "Hungary" },
  { id: "iceland", name: "Iceland" },
  { id: "india", name: "India" },
  { id: "indonesia", name: "Indonesia" },
  { id: "iran", name: "Iran" },
  { id: "iraq", name: "Iraq" },
  { id: "ireland", name: "Ireland" },
  { id: "israel", name: "Israel" },
  { id: "italy", name: "Italy" },
  { id: "jamaica", name: "Jamaica" },
  { id: "japan", name: "Japan" },
  { id: "jordan", name: "Jordan" },
  { id: "kazakhstan", name: "Kazakhstan" },
  { id: "kenya", name: "Kenya" },
  { id: "kiribati", name: "Kiribati" },
  { id: "korea-north", name: "North Korea" },
  { id: "korea-south", name: "South Korea" },
  { id: "kosovo", name: "Kosovo" },
  { id: "kuwait", name: "Kuwait" },
  { id: "kyrgyzstan", name: "Kyrgyzstan" },
  { id: "laos", name: "Laos" },
  { id: "latvia", name: "Latvia" },
  { id: "lebanon", name: "Lebanon" },
  { id: "lesotho", name: "Lesotho" },
  { id: "liberia", name: "Liberia" },
  { id: "libya", name: "Libya" },
  { id: "liechtenstein", name: "Liechtenstein" },
  { id: "lithuania", name: "Lithuania" },
  { id: "luxembourg", name: "Luxembourg" },
  { id: "madagascar", name: "Madagascar" },
  { id: "malawi", name: "Malawi" },
  { id: "malaysia", name: "Malaysia" },
  { id: "maldives", name: "Maldives" },
  { id: "mali", name: "Mali" },
  { id: "malta", name: "Malta" },
  { id: "marshall-islands", name: "Marshall Islands" },
  { id: "mauritania", name: "Mauritania" },
  { id: "mauritius", name: "Mauritius" },
  { id: "mexico", name: "Mexico" },
  { id: "micronesia", name: "Micronesia" },
  { id: "moldova", name: "Moldova" },
  { id: "monaco", name: "Monaco" },
  { id: "mongolia", name: "Mongolia" },
  { id: "montenegro", name: "Montenegro" },
  { id: "morocco", name: "Morocco" },
  { id: "mozambique", name: "Mozambique" },
  { id: "myanmar", name: "Myanmar" },
  { id: "namibia", name: "Namibia" },
  { id: "nauru", name: "Nauru" },
  { id: "nepal", name: "Nepal" },
  { id: "netherlands", name: "Netherlands" },
  { id: "new-zealand", name: "New Zealand" },
  { id: "nicaragua", name: "Nicaragua" },
  { id: "niger", name: "Niger" },
  { id: "nigeria", name: "Nigeria" },
  { id: "north-macedonia", name: "North Macedonia" },
  { id: "norway", name: "Norway" },
  { id: "oman", name: "Oman" },
  { id: "pakistan", name: "Pakistan" },
  { id: "palau", name: "Palau" },
  { id: "panama", name: "Panama" },
  { id: "papua-new-guinea", name: "Papua New Guinea" },
  { id: "paraguay", name: "Paraguay" },
  { id: "peru", name: "Peru" },
  { id: "philippines", name: "Philippines" },
  { id: "poland", name: "Poland" },
  { id: "portugal", name: "Portugal" },
  { id: "qatar", name: "Qatar" },
  { id: "romania", name: "Romania" },
  { id: "russia", name: "Russia" },
  { id: "rwanda", name: "Rwanda" },
  { id: "saint-kitts-and-nevis", name: "Saint Kitts and Nevis" },
  { id: "saint-lucia", name: "Saint Lucia" },
  { id: "saint-vincent-and-the-grenadines", name: "Saint Vincent and the Grenadines" },
  { id: "samoa", name: "Samoa" },
  { id: "san-marino", name: "San Marino" },
  { id: "sao-tome-and-principe", name: "Sao Tome and Principe" },
  { id: "saudi-arabia", name: "Saudi Arabia" },
  { id: "senegal", name: "Senegal" },
  { id: "serbia", name: "Serbia" },
  { id: "seychelles", name: "Seychelles" },
  { id: "sierra-leone", name: "Sierra Leone" },
  { id: "singapore", name: "Singapore" },
  { id: "slovakia", name: "Slovakia" },
  { id: "slovenia", name: "Slovenia" },
  { id: "solomon-islands", name: "Solomon Islands" },
  { id: "somalia", name: "Somalia" },
  { id: "south-africa", name: "South Africa" },
  { id: "south-sudan", name: "South Sudan" },
  { id: "spain", name: "Spain" },
  { id: "sri-lanka", name: "Sri Lanka" },
  { id: "sudan", name: "Sudan" },
  { id: "suriname", name: "Suriname" },
  { id: "sweden", name: "Sweden" },
  { id: "switzerland", name: "Switzerland" },
  { id: "syria", name: "Syria" },
  { id: "taiwan", name: "Taiwan" },
  { id: "tajikistan", name: "Tajikistan" },
  { id: "tanzania", name: "Tanzania" },
  { id: "thailand", name: "Thailand" },
  { id: "togo", name: "Togo" },
  { id: "tonga", name: "Tonga" },
  { id: "trinidad-and-tobago", name: "Trinidad and Tobago" },
  { id: "tunisia", name: "Tunisia" },
  { id: "turkey", name: "Turkey" },
  { id: "turkmenistan", name: "Turkmenistan" },
  { id: "tuvalu", name: "Tuvalu" },
  { id: "uganda", name: "Uganda" },
  { id: "ukraine", name: "Ukraine" },
  { id: "united-arab-emirates", name: "United Arab Emirates" },
  { id: "united-kingdom", name: "United Kingdom" },
  { id: "united-states", name: "United States" },
  { id: "uruguay", name: "Uruguay" },
  { id: "uzbekistan", name: "Uzbekistan" },
  { id: "vanuatu", name: "Vanuatu" },
  { id: "venezuela", name: "Venezuela" },
  { id: "vietnam", name: "Vietnam" },
  { id: "yemen", name: "Yemen" },
  { id: "zambia", name: "Zambia" },
  { id: "zimbabwe", name: "Zimbabwe" }
];

filteredCountryList: any[] = [...this.countryList];

countryDropdownOpen = false;
searchCountryControl = new FormControl('');
selectedCountryName = "";

// Toggle Dropdown
toggleCountryDropdown() {
  this.countryDropdownOpen = !this.countryDropdownOpen;
}

closeCountryDropdown() {
  this.countryDropdownOpen = false;
}

// Select
selectCountry(item: any) {
  this.selectedCountryName = item.name;

  this.EmployeeForms.patchValue({
    currentCountry: item.id
  });

  this.closeCountryDropdown();
}

// Add New
openAddNewCountry() {
  Swal.fire({
    title: "Add New Country",
    input: "text",
    inputPlaceholder: "Enter Country Name",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const newItem = {
        id: result.value,
        name: result.value
      };

      this.countryList.push(newItem);
      this.filteredCountryList = [...this.countryList];

      this.selectedCountryName = result.value;

      this.EmployeeForms.patchValue({
        currCountry: newItem.id
      });
    }
  });
}


// ----------------------
// Permanent Country Dropdown
// ----------------------
permCountryList: any[] = [...this.countryList]; // same list as current country
filteredPermCountryList: any[] = [...this.permCountryList];

permCountryDropdownOpen = false;
searchPermCountryControl = new FormControl('');
selectedPermCountryName = "";

// Toggle Dropdown
togglePermCountryDropdown() {
  this.permCountryDropdownOpen = !this.permCountryDropdownOpen;
}

closePermCountryDropdown() {
  this.permCountryDropdownOpen = false;
}

// Select
selectPermCountry(item: any) {
  this.selectedPermCountryName = item.name;

  this.EmployeeForms.patchValue({
    permanentCountry: item.id
  });

  this.closePermCountryDropdown();
}

// Add New
openAddNewPermCountry() {
  Swal.fire({
    title: "Add New Country",
    input: "text",
    inputPlaceholder: "Enter Country Name",
    showCancelButton: true,
    confirmButtonText: "Save",
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const newItem = {
        id: result.value,
        name: result.value
      };

      this.permCountryList.push(newItem);
      this.filteredPermCountryList = [...this.permCountryList];

      this.selectedPermCountryName = result.value;

      this.EmployeeForms.patchValue({
        permCountry: newItem.id
      });
    }
  });
}

selectedAadharFileName: string = "";
selectedAadharFile: File | null = null;

onAadharFileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedAadharFile = file;
  this.selectedAadharFileName = file.name;

  // store name in form
  this.EmployeeForms.patchValue({
    aadharFilePath: file.name
  });
}

removeAadharFile() {
  this.selectedAadharFile = null;
  this.selectedAadharFileName = "";

  this.EmployeeForms.patchValue({
    aadharFilePath: ""
  });
}

selectedPanFileName: string = "";
selectedPanFile: File | null = null;

onPanFileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedPanFile = file;
  this.selectedPanFileName = file.name;

  // Update formControl
  this.EmployeeForms.patchValue({
    panCardFileNamePath: file.name
  });
}

removePanFile() {
  this.selectedPanFile = null;
  this.selectedPanFileName = "";

  this.EmployeeForms.patchValue({
    panCardFileNamePath: ""
  });
}


selectedLicenseFileName: string = "";
selectedLicenseFile: File | null = null;

onLicenseFileSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedLicenseFile = file;
  this.selectedLicenseFileName = file.name;

  this.EmployeeForms.patchValue({
    licenseFile: file.name
  });
}

removeLicenseFile() {
  this.selectedLicenseFile = null;
  this.selectedLicenseFileName = "";

  this.EmployeeForms.patchValue({
    licenseFile: ""
  });
}


employeePhotoPreview: string | null = null;
selectedEmployeePhotoFile: File | null = null;
employeePhotoName = '';

onEmployeePhotoSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedEmployeePhotoFile = file;
    this.employeePhotoName = file.name;


  // Preview
  const reader = new FileReader();
  reader.onload = () => {
    this.employeePhotoPreview = reader.result as string;
  };
  reader.readAsDataURL(file);

  this.EmployeeForms.patchValue({
    photoFilePath: file.name
  });
}

removeEmployeePhoto() {
  this.employeePhotoPreview = null;
  this.selectedEmployeePhotoFile = null;

  this.EmployeeForms.patchValue({
    photoFilePath: ""
  });
}


fitnessCertFileName: string | null = null;
selectedFitnessCertFile: File | null = null;

onFitnessCertSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedFitnessCertFile = file;
  this.fitnessCertFileName = file.name;

  this.EmployeeForms.patchValue({
    fitnessCertificateFile: file.name
  });
}

removeFitnessCert() {
  this.selectedFitnessCertFile = null;
  this.fitnessCertFileName = null;

  this.EmployeeForms.patchValue({
    fitnessCertificateFile: ""
  });
}


policeVerificationFileName: string | null = null;
selectedPoliceVerificationFile: File | null = null;

onPoliceVerificationSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedPoliceVerificationFile = file;
  this.policeVerificationFileName = file.name;

  this.EmployeeForms.patchValue({
    policeVerificationFile: file.name
  });
}

removePoliceVerification() {
  this.selectedPoliceVerificationFile = null;
  this.policeVerificationFileName = null;

  this.EmployeeForms.patchValue({
    policeVerificationFile: ""
  });
}


gratuityNominationFileName: string | null = null;
selectedGratuityNominationFile: File | null = null;

// On Select
onGratuityNominationSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedGratuityNominationFile = file;
  this.gratuityNominationFileName = file.name;

  this.EmployeeForms.patchValue({
    gratuityNominationFile: file.name
  });
}


relievingLetterFileName: string | null = null;
selectedRelievingLetterFile: File | null = null;

// On Select
onRelievingLetterSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedRelievingLetterFile = file;
  this.relievingLetterFileName = file.name;

  this.EmployeeForms.patchValue({
    relievingLetter: file.name
  });
}

// Remove
removeRelievingLetter() {
  this.selectedRelievingLetterFile = null;
  this.relievingLetterFileName = null;

  this.EmployeeForms.patchValue({
    relievingLetter: ""
  });
}


bankStatementFileName: string | null = null;
selectedBankStatementFile: File | null = null;

// On Select
onBankStatementSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedBankStatementFile = file;
  this.bankStatementFileName = file.name;

  this.EmployeeForms.patchValue({
    bankStatement: file.name
  });
}

// Remove
removeBankStatement() {
  this.selectedBankStatementFile = null;
  this.bankStatementFileName = null;

  this.EmployeeForms.patchValue({
    bankStatement: ""
  });
}



experienceLetterFileName: string | null = null;
selectedExperienceLetterFile: File | null = null;

// On Select
onExperienceLetterSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedExperienceLetterFile = file;
  this.experienceLetterFileName = file.name;

  this.EmployeeForms.patchValue({
    experienceLetter: file.name
  });
}

// Remove
removeExperienceLetter() {
  this.selectedExperienceLetterFile = null;
  this.experienceLetterFileName = null;

  this.EmployeeForms.patchValue({
    experienceLetter: ""
  });
}



resignationLetterFileName: string | null = null;
selectedResignationLetterFile: File | null = null;

// On Select
onResignationLetterSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedResignationLetterFile = file;
  this.resignationLetterFileName = file.name;

  this.EmployeeForms.patchValue({
    resignationLetter: file.name
  });
}

// Remove
removeResignationLetter() {
  this.selectedResignationLetterFile = null;
  this.resignationLetterFileName = null;

  this.EmployeeForms.patchValue({
    resignationLetter: ""
  });
}




signatureFileName: string | null = null;
selectedSignatureFile: File | null = null;
onSignatureSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedSignatureFile = file;
  this.signatureFileName = file.name;

  this.EmployeeForms.patchValue({
    signatureFile: file.name
  });
}

removeSignature() {
  this.selectedSignatureFile = null;
  this.signatureFileName = null;

  this.EmployeeForms.patchValue({
    signatureFile: ""
  });
}

// Remove
removeGratuityNomination() {
  this.selectedGratuityNominationFile = null;
  this.gratuityNominationFileName = null;

  this.EmployeeForms.patchValue({
    gratuityNominationFile: ""
  });
}



drivingLicenseFileName: string | null = null;
selectedDrivingLicenseFile: File | null = null;

// On Select
onDrivingLicenseSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  this.selectedDrivingLicenseFile = file;
  this.drivingLicenseFileName = file.name;

  this.EmployeeForms.patchValue({
    drivingLicenseNo: file.name
  });
}

// Remove
removeDrivingLicense() {
  this.selectedDrivingLicenseFile = null;
  this.drivingLicenseFileName = null;

  this.EmployeeForms.patchValue({
    drivingLicenseNo: ""
  });
}

get educationDetailsList(): FormArray {
  return this.EmployeeForms.get('educationDetailsList') as FormArray;
}

addEduRow() {
  this.educationDetailsList.push(
    this.fb.group({
      qualificationType: [''],
      courseName: [''],
      percentage: [null],
      startDate: [''],
      endDate: [''],
      institute: [''],
      empEducationCertificatesFilePaths: [null],
    })
  );
}

removeEduRow(index: number) {
  this.educationDetailsList.removeAt(index);
}

onFileSelected(event: any, index: number) {
  const file = event.target.files[0];
  if (file) {
    this.educationDetailsList
      .at(index)
      .get('empEducationCertificatesFilePaths')
      ?.setValue(file);
  }
}

get empBankDetailsList(): FormArray {
  return this.EmployeeForms.get('empBankDetailsList') as FormArray;
}

addBankRow() {
  this.empBankDetailsList.push(
    this.fb.group({
      accountHolderName: [''],
      bankName: [''],
      accountNumber: [null],
      ifsc: [''],
      branch: ['']
    })
  );
}

removeBankRow(index: number) {
  this.empBankDetailsList.removeAt(index);
}

onBankFileSelected(event: any, index: number) {
  const file = event.target.files[0];
  if (file) {
    this.empBankDetailsList
      .at(index)
      .get('empBankPassBooksFilePaths')
      ?.setValue(file);
  }
}


openCards: any = {
  currentAddress: false,
  permanentAddress: false,
  officeAddress: false,
  newJoiningDetails: false,
  personalDocuments: false,
  previousOrganizationDetails: false,
  educationDetails: false,
  declarationDetails: false,
};

toggleCard(cardName: string) {
  this.openCards[cardName] = !this.openCards[cardName];
}


  copyAddress(event: any): void {
    if (event.target.checked) {
      this.EmployeeForms.get('copyToPermanentAddress').setValue(true);
      this.EmployeeForms.patchValue({
        permanentAddressLine1: this.EmployeeForms.get('currentAddressLine1').value,
        permanentAddressLine2: this.EmployeeForms.get('currentAddressLine2').value,
        permanentCity: this.EmployeeForms.get('currentCity').value,
        permanentState: this.EmployeeForms.get('currentState').value,
        permanentZipCode: this.EmployeeForms.get('currentZipCode').value,
        permanentCountry: this.EmployeeForms.get('currentCountry').value,
      });
      this.selectedPermCountryName = this.EmployeeForms.get('currentCountry').value;
      this.EmployeeForms.get('permanentAddressLine1').disable();
      this.EmployeeForms.get('permanentAddressLine2').disable();
      this.EmployeeForms.get('permanentCity').disable();
      this.EmployeeForms.get('permanentState').disable();
      this.EmployeeForms.get('permanentZipCode').disable();
      this.EmployeeForms.get('permanentCountry').disable();
    } else {
      this.EmployeeForms.get('copyToPermanentAddress').setValue(false);
      this.EmployeeForms.patchValue({
        permanentAddressLine1: '',
        permanentAddressLine2: '',
        permanentCity: '',
        permanentState: '',
        permanentZipCode: '',
        permanentCountry: '',
      });
      this.selectedPermCountryName = "";
      this.EmployeeForms.get('permanentAddressLine1').enable();
      this.EmployeeForms.get('permanentAddressLine2').enable();
      this.EmployeeForms.get('permanentCity').enable();
      this.EmployeeForms.get('permanentState').enable();
      this.EmployeeForms.get('permanentZipCode').enable();
      this.EmployeeForms.get('permanentCountry').enable();
    }
  }


   sections = [
    { title: 'Nominee', key: 'nominee', open: false },
    { title: 'Training', key: 'training', open: false },
    { title: 'Training Feedback', key: 'feedback', open: false },
    { title: 'Exit Details', key: 'exit', open: false },
  ];
  onAddClick(key: string, event: Event, section:any) {
    console.log('Add new clicked for:', section);
    event.stopPropagation();

    switch (key) {
      case 'nominee':
        this.router.navigate(['hrms/nominee-form']);
        break;

      case 'training':
        this.router.navigate(['hrms/training-form']);
        break;

      case 'feedback':
        this.router.navigate([
          'hrms/training-feedback-form'
        ]);
        break;

      case 'exit':
        this.router.navigate([
          'hrms/exit-detail-form'
        ]);
        break;
    }
  }

  // SEPARATE ARRAYS
  nomineeData: any[] = [];
  nomineeColumns: string[] = [];

  trainingData: any[] = [];
  trainingColumns: string[] = [];

  feedbackData: any[] = [];
  feedbackColumns: string[] = [];

  exitData: any[] = [];
  exitColumns: string[] = [];

  toggleSection(index: number) {
    this.sections[index].open = !this.sections[index].open;

    const sec = this.sections[index];

    if (!sec.open) return;

    if (sec.key === 'nominee') this.getNomineeDetails();
    if (sec.key === 'training') this.getTrainingDetails();
    if (sec.key === 'feedback') this.getFeedbackDetails();
    if (sec.key === 'exit') this.getExitDetails();
  }

  // ===== NOMINEE =====
  getNomineeDetails() {
    this.employeeService
      .getNomineesByEmployeeId(this.idForAdditionalForm)
      .subscribe((res: any) => {
        this.nomineeData = res.data ?? res;
        this.nomineeColumns = this.nomineeData.length
          ? Object.keys(this.nomineeData[0])
          : [];
      });
  }

  // ===== TRAINING =====
  getTrainingDetails() {
    this.employeeService
      .getTrainingsByEmployeeIdInAdditionalList(this.idForAdditionalForm)
      .subscribe((res: any) => {
        this.trainingData = res.data ?? res;
        this.trainingColumns = this.trainingData.length
          ? Object.keys(this.trainingData[0])
          : [];
      });
  }

  // ===== FEEDBACK =====
  getFeedbackDetails() {
    this.employeeService
      .getTrainingFeedbacksByEmployeeId(this.idForAdditionalForm)
      .subscribe((res: any) => {
        this.feedbackData = res.data ?? res;
        this.feedbackColumns = this.feedbackData.length
          ? Object.keys(this.feedbackData[0])
          : [];
      });
  }

  // ===== EXIT DETAILS =====
  getExitDetails() {
    this.employeeService
      .getExitDetailsByEmployeeId(this.idForAdditionalForm)
      .subscribe((res: any) => {
        this.exitData = res.data ?? res;
        this.exitColumns = this.exitData.length
          ? Object.keys(this.exitData[0])
          : [];
      });
  }

  editIndex: number | null = null;

  onEditNominee(row: any, index: number): void {
    console.log('Edit nominee:', row, index);

    // ✅ Patch values safely

    // ✅ Store index for update logic
    this.editIndex = index;

    this.router.navigateByUrl('hrms/nominee-form/edit/' + row.id);
  }

  onEdittraining(row: any, index: number): void {
    console.log('Edit nominee:', row, index);

    // ✅ Patch values safely
    this.router.navigateByUrl('hrms/training-form/edit/' + row.trainingId);
    // ✅ Store index for update logic
    this.editIndex = index;
  }

    onEditfeedback(row: any, index: number): void {
    console.log('Edit nominee:', row, index);

    // ✅ Patch values safely
    this.router.navigateByUrl('hrms/training-feedback-form/edit/' + row.trainingFeedbackId);
    // ✅ Store index for update logic
    this.editIndex = index;
  }

    onEditexit(row: any, index: number): void {
    console.log('Edit nominee:', row, index);
    this.editIndex = index;

    this.router.navigateByUrl('hrms/exit-detail-form/edit/' + row.empExitId);
    // ✅ Patch values safely

    // ✅ Store index for update logic
  }

}
