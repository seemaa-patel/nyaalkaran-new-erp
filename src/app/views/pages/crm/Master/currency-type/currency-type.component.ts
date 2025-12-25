// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-currency-type',
//   templateUrl: './currency-type.component.html',
//   styleUrls: ['./currency-type.component.css']
// })
// export class CurrencyTypeComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import { CurrencytypeService } from 'src/app/services/crm/currencytype.service';

@Component({
   selector: 'app-currency-type',
  templateUrl: './currency-type.component.html',
  styleUrls: ['./currency-type.component.css']
})
export class CurrencyTypeComponent implements OnInit {
  currencyType: any[] = [];
  selectedRowIds: number[] = [];
  activeChemicals: any[] = [];
  inactiveChemicals: any[] = [];
  pageSize: number = 10;
  currentPage: number = 1;
  totalPages: number = 0;
  visiblePages: number[] = [];
  pageSizes: number[] = [10, 20, 50, 100];
  totalRecords: number = 0;
  isLoading = false;
  activeTab: string = 'active';
  isModalOpen: boolean = false;
  CurrencyTypeForms: FormGroup;

  constructor(
    private apiService: CurrencytypeService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.CurrencyTypeForms = this.fb.group({
      FileNamePath: ['', Validators.required],
    });
    this.editIconClick = this.editIconClick.bind(this);
  }

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading = true;
    const data = this.activeTab === 'active';
    this.apiService.getCurrencyTypedetail2(this.currentPage, this.pageSize, data)
      .subscribe((response: any) => {
        this.isLoading = false;
        this.currencyType = response.data?.content ?? [];
        this.totalRecords = response.data?.totalElements ?? this.currencyType.length;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        this.filterChemicalData();
        this.updateVisiblePages();
      }, error => {
        this.isLoading = false;
        Swal.fire('Error', 'Failed to load data', 'error');
      });
  }

  filterChemicalData(): void {
    this.activeChemicals = this.currencyType.filter(item => item.isActive);
    this.inactiveChemicals = this.currencyType.filter(item => !item.isActive);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.selectedRowIds = [];
    this.fetchData();
  }

  toggleStatus(data: any): void {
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
      this.selectedRowIds = this.currencyType.map(row => row.id);
    } else {
      this.selectedRowIds = [];
    }
  }

  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }

  deleteMultipleSelected(ids: number[]): void {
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
        this.apiService.deletemultiplecheckCurrencyTypelist(ids).subscribe(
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

  exportSelectedExcel(ids: number[]): void {
    const selectedData = this.currencyType.filter(item => ids.includes(item.id));
    const filteredData = selectedData.map(item => ({ currencyType: item.currencyType }));
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData, {
      header: ['currencyType'],
    });
    const workbook: XLSX.WorkBook = { Sheets: { data: worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'CurrencyType_export');
  }

  exportSelectedPdf(ids: number[]): void {
    const selectedData = this.currencyType.filter(item => ids.includes(item.id));
    if (!selectedData.length) {
      Swal.fire('Info', 'No records selected for PDF export', 'info');
      return;
    }
    const doc = new jsPDF();
    const rows = selectedData.map(item => [
      item.id,
      item.currencyType,
      item.isActive ? 'Active' : 'Inactive',
    ]);
    doc.text('Selected Currency Types', 10, 10);
    (doc as any).autoTable({
      head: [['ID', 'Currency Type', 'Status']],
      body: rows,
    });
    doc.save('CurrencyType_export.pdf');
  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/octet-stream' });
    const a: HTMLAnchorElement = document.createElement('a');
    document.body.appendChild(a);
    a.href = window.URL.createObjectURL(data);
    a.download = `${fileName}.xlsx`;
    a.click();
    document.body.removeChild(a);
  }

  addUser() {
    this.router.navigate(['dashboard/currencytype']);
  }

  editIconClick(id: any) {
    this.router.navigate(['dashboard/currencytype/edit', id]);
  }

  onPageChanged(page: number): void {
    if (page > 0 && page <= this.totalPages) {
      this.currentPage = page;
      this.fetchData();
    }
  }

  onNextPageSet(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.fetchData();
    }
  }

  onPreviousPageSet(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.fetchData();
    }
  }

  onFirstPage(): void {
    if (this.currentPage > 1) {
      this.currentPage = 1;
      this.fetchData();
    }
  }

  onLastPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage = this.totalPages;
      this.fetchData();
    }
  }

  onPageSizeChanged(event: Event): void {
    const selectedPageSize = +(event.target as HTMLInputElement).value;
    if (selectedPageSize !== this.pageSize) {
      this.pageSize = selectedPageSize;
      this.currentPage = 1;
      this.fetchData();
    }
  }

  updateVisiblePages(): void {
    const maxPagesToShow = 5;
    this.visiblePages = [];
    if (this.totalPages <= maxPagesToShow) {
      this.visiblePages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    } else {
      let startPage: number, endPage: number;
      const halfRange = Math.floor(maxPagesToShow / 2);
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

  openModal() { this.isModalOpen = true; }
  closeModal() { this.isModalOpen = false; }
  downloadExcel() {
    this.apiService.getExcelSheet().subscribe(
      (response: Blob) => this.downloadFile(response),
      (error) => Swal.fire('Error', 'Error downloading Excel template.', 'error')
    );
  }
  downloadFile(blob: Blob) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CurrencyType_template.xlsx';
    a.click();
    window.URL.revokeObjectURL(url);
  }
  exportData(event: Event) {
    const formData = new FormData();
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file: File = input.files[0];
      formData.append('import-file', file, file.name);
      Object.entries(this.CurrencyTypeForms.value).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, String(value));
        }
      });
      this.apiService.uploadExcelSheet(formData).subscribe(
        () => {
          Swal.fire('Success', 'File uploaded successfully', 'success');
          this.closeModal();
          this.fetchData();
        },
        () => Swal.fire('Error', 'File upload failed', 'error')
      );
    } else {
      Swal.fire('Warning', 'No file selected', 'warning');
    }
  }
  redirectToAnotherPage() {
    this.closeModal();
    this.fetchData();
  }
}
