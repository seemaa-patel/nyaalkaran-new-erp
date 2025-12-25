import { Component, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import { DxDataGridComponent } from 'devextreme-angular';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { BranchaddressService } from 'src/app/services/crm/branchaddress.service';
@Component({
  selector: 'app-branch-address',
  templateUrl: './branch-address.component.html',
  styleUrls: ['./branch-address.component.css']
})
export class BranchAddressComponent implements OnInit {
 @ViewChild(DxDataGridComponent, { static: false }) dataGrid!: DxDataGridComponent;

  branchAddressData: any[] = [];
  activeChemicals: any[] = [];
  inactiveChemicals: any[] = [];
  dataSource: any[] = [];
  selectedRowIds: any[] = [];
  visibleColumns: string[] = [
    'branch',
    'supplierAddressLine1',
    'supplierAddressLine2',
    'supplierCity',
    'supplierState',
    'supplierCountry',
    'supplierPostalCode',
    'supplierPincode'
  ];
  columnDisplayNameMap: { [key: string]: string } = {
    branch: 'Branch',
    supplierAddressLine1: 'Address Line 1',
    supplierAddressLine2: 'Address Line 2',
    supplierCity: 'City',
    supplierState: 'State',
    supplierCountry: 'Country',
    supplierPostalCode: 'Postal Code',
    supplierPincode: 'Pincode',
  };

  pageSize: number = 10;
  currentPage: number = 1;
  totalPages: number = 0;
  visiblePages: number[] = [];
  pageSizes: number[] = [10, 20, 50, 100];
  totalRecords: number = 0;
  isLoading = false;
  activeTab: string = 'active';
  BranchAddressForms: FormGroup;
  isModalOpen: boolean = false;

  // Modal toggle flag

  constructor(
    private apiService: BranchaddressService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.BranchAddressForms = this.fb.group({
      FileNamePath: ['', Validators.required],
    });
    this.editIconClick = this.editIconClick.bind(this);
  }

  ngOnInit() {
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading = true;
    const isActive = this.activeTab === 'active';
    this.apiService.getBranchAddressdetail2(this.currentPage, this.pageSize, isActive).subscribe(
      (response: any) => {
        this.isLoading = false;
        this.totalRecords = response.data?.totalElements ?? 0;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        this.branchAddressData = response.data?.content ?? [];
        this.filterChemicalData();

        this.dataSource = this.branchAddressData.map(item => ({ ...item }));
        this.updateVisiblePages();
      },
      (error) => {
        this.isLoading = false;
        Swal.fire('Error', 'Failed to load data', 'error');
      }
    );
  }

  filterChemicalData() {
    this.activeChemicals = this.branchAddressData.filter(item => item.isActive);
    this.inactiveChemicals = this.branchAddressData.filter(item => !item.isActive);
  }

  setActiveTab(tab: string) {
    if (this.activeTab !== tab) {
      this.activeTab = tab;
      this.currentPage = 1;
      this.selectedRowIds = [];
      this.fetchData();
    }
  }

  toggleStatus(data: any) {
    const action = data.isActive ? 'inactive' : 'active';
    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to ${action} this record?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: data.isActive ? '#d33' : '#3085d6',
      cancelButtonColor: '#6c757d',
      confirmButtonText: `Yes, ${action} it!`,
      cancelButtonText: 'Cancel',
    }).then(result => {
      if (result.isConfirmed) {
        const previousStatus = data.isActive;
        data.isActive = !data.isActive;
        this.apiService.updateStatus(data.id, data.isActive).subscribe(
          () => {
            this.filterChemicalData();
            Swal.fire({
              icon: 'success',
              title: `Record ${action}d successfully!`,
              toast: true,
              position: 'bottom-end',
              timer: 2000,
              showConfirmButton: false,
            });
          },
          () => {
            data.isActive = previousStatus;
            Swal.fire({
              icon: 'error',
              title: 'Error updating status',
              toast: true,
              position: 'bottom-end',
              timer: 2000,
              showConfirmButton: false,
            });
          }
        );
      }
    });
  }

  onSelectionChanged(event: any, id: number) {
    if (event.target.checked) {
      if (!this.selectedRowIds.includes(id)) {
        this.selectedRowIds.push(id);
      }
    } else {
      this.selectedRowIds = this.selectedRowIds.filter(rowId => rowId !== id);
    }
  }

  selectAllRows(event: any) {
    if (event.target.checked) {
      this.selectedRowIds = this.branchAddressData.map(row => row.id);
    } else {
      this.selectedRowIds = [];
    }
  }

  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }

  deleteMultipleSelected(ids: number[]) {
    if (!ids.length) return;
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete the selected records?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete!',
      cancelButtonText: 'Cancel',
    }).then(result => {
      if (result.isConfirmed) {
        this.apiService.deletemultiplecheckBranchAddresslist(ids).subscribe(
          () => {
            this.selectedRowIds = [];
            this.fetchData();
            Swal.fire({
              icon: 'success',
              title: 'Deleted successfully',
              toast: true,
              position: 'bottom-end',
              timer: 2000,
              showConfirmButton: false,
            });
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Error deleting records',
              toast: true,
              position: 'bottom-end',
              timer: 2000,
              showConfirmButton: false,
            });
          }
        );
      } else {
        this.selectedRowIds = [];
      }
    });
  }

  exportSelectedExcel(ids: number[]) {
    const selectedData = this.branchAddressData.filter(item => ids.includes(item.id));
    const filteredData = selectedData.map(item => ({
      branch: item.branch,
      supplierAddressLine1: item.supplierAddressLine1,
      supplierAddressLine2: item.supplierAddressLine2,
      supplierCity: item.supplierCity,
      supplierState: item.supplierState,
      supplierCountry: item.supplierCountry,
      supplierPostalCode: item.supplierPostalCode,
      supplierPincode: item.supplierPincode,
    }));

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData, {
      header: this.visibleColumns,
    });
    const workbook: XLSX.WorkBook = { Sheets: { data: worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'BranchAddress_export');
  }

  exportSelectedPdf(selectedRowIds: number[]): void {
    const selectedData = this.branchAddressData.filter(item => selectedRowIds.includes(item.id));
    const filteredData = selectedData.map(item => ({
      branch: item.branch,
      supplierAddressLine1: item.supplierAddressLine1,
      supplierAddressLine2: item.supplierAddressLine2,
      supplierCity: item.supplierCity,
      supplierState: item.supplierState,
      supplierCountry: item.supplierCountry,
      supplierPostalCode: item.supplierPostalCode,
      supplierPincode: item.supplierPincode,
    }));

    if (filteredData.length) {
      const columns = Object.keys(filteredData[0]);
      const rows = filteredData.map(row => Object.values(row));

      const doc = new jsPDF();
      try {
        (doc as any).autoTable({
          head: [columns],
          body: rows,
        });
        doc.save('BranchAddress_export.pdf');
      } catch (error) {
        console.error('Error generating PDF:', error);
        Swal.fire('Error', 'Failed to generate PDF', 'error');
      }
    } else {
      Swal.fire('Info', 'No records selected for PDF export', 'info');
    }
  }

  saveAsExcelFile(buffer: any, fileName: string) {
    const data: Blob = new Blob([buffer], { type: 'application/octet-stream' });
    const a: HTMLAnchorElement = document.createElement('a');
    document.body.appendChild(a);
    a.href = window.URL.createObjectURL(data);
    a.download = `${fileName}.xlsx`;
    a.click();
    document.body.removeChild(a);
  }

  addUser() {
    this.router.navigate(['dashboard/branchaddress']);
  }

  editIconClick(id: any) {
    this.router.navigate(['dashboard/branchaddress/edit', id]);
  }

  onPageChanged(page: number) {
    if (page > 0 && page <= this.totalPages) {
      this.currentPage = page;
      this.fetchData();
    }
  }

  onNextPageSet() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.fetchData();
    }
  }

  onPreviousPageSet() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.fetchData();
    }
  }

  onFirstPage() {
    if (this.currentPage > 1) {
      this.currentPage = 1;
      this.fetchData();
    }
  }

  onLastPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage = this.totalPages;
      this.fetchData();
    }
  }

  onPageSizeChanged(event: Event) {
    const selectedPageSize = +(event.target as HTMLSelectElement).value;
    if (selectedPageSize !== this.pageSize) {
      this.pageSize = selectedPageSize;
      this.currentPage = 1;
      this.fetchData();
    }
  }

  updateVisiblePages() {
    const maxPagesToShow = 5;
    this.visiblePages = [];
    if (this.totalPages <= maxPagesToShow) {
      this.visiblePages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    } else {
      const halfRange = Math.floor(maxPagesToShow / 2);
      let startPage: number, endPage: number;

      if (this.currentPage <= halfRange) {
        startPage = 1;
        endPage = maxPagesToShow;
      } else if (this.currentPage + halfRange >= this.totalPages) {
        startPage = this.totalPages - maxPagesToShow + 1;
        endPage = this.totalPages;
      } else {
        startPage = this.currentPage - halfRange;
        endPage = this.currentPage + halfRange;
      }

      this.visiblePages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
    }
  }

    // Open modal
  openModal() {
    this.isModalOpen = true;
  }

  // Close modal
  closeModal() {
    this.isModalOpen = false;
  }

  downloadExcel() {
    // Call your API to get the file blob or static url
    // Example - replace with your actual API call:
    this.apiService.getExcelSheet().subscribe(
      (response: Blob) => {
        this.downloadFile(response);
      },
      (error) => {
        console.error('Error fetching Excel template:', error);
        // Use Swal or alert to notify user if you want:
        Swal.fire('Error', 'Error downloading Excel template.', 'error');
      }
    );
  }
    downloadFile(blob: Blob) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BranchAddress_template.xlsx'; // desired filename
    a.click();
    window.URL.revokeObjectURL(url);
  }
exportData(event: Event) {
  const formData = new FormData();

  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    // Take the first file from the FileList, NOT the whole FileList:
    const file: File = input.files[0];

    // Append the file (Blob) correctly:
    formData.append('import-file', file, file.name);

    // Append other form values; ensure they are strings or Blobs by converting values:
    Object.entries(this.BranchAddressForms.value).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, String(value));
      }
    });

    this.apiService.uploadExcelSheet(formData).subscribe(
      response => {
        Swal.fire('Success', 'File uploaded successfully', 'success');
        this.closeModal();
        this.fetchData();
      },
      error => {
        Swal.fire('Error', 'File upload failed', 'error');
      }
    );
  } else {
    Swal.fire('Warning', 'No file selected', 'warning');
  }
}


    redirectToAnotherPage() {
    // You can trigger any action here and close modal
    this.closeModal();
    this.fetchData();
  }
}