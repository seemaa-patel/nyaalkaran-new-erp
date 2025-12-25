import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentService } from 'src/app/services/hrms/department.service';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css'],
})
export class DepartmentComponent implements OnInit {
  departmentName: any[] = [];
  selectedRowIds: number[] = [];
  selectedDepartmentIds: number[] = [];
  pageSize: number = 10;
  expandedDetails: any = null;
  activeTab: 'active' | 'inactive' = 'active';
  activeFilters: any = {};
  currentPage: number = 1;
  totalPages: number = 0;
  columns: any[] = [];
  visiblePages: number[] = [];
  pageSizes: number[] = [10, 20, 50, 100];
  totalRecords: number = 0;
  showFilterPanel = false;
  filteredColumns: any[] = [];
  allDesignations: any[] = []; // full API data
  filteredData: any[] = []; // filtered data
  displayedDepartments: any[] = []; // paginated data (you already have this)
  isLoading = false;
  filterable: true | false;

  constructor(
    private apiService: EmployeeService,
    private httpapiService: DepartmentService,
    private router: Router
  ) {}
  isEditMode = false;
  departmentId!: number;
  ngOnInit(): void {
    this.fetchData();
  }
  filterColumns() {
    this.apiService.getFilterColumns().subscribe((response: any) => {
      this.filteredColumns = response.data;
    });
  }
  // columns = [
  //   { type: 'checkbox', filterable: false },
  //   { header: 'Status', type: 'status', field: 'isActive', filterable: false },
  //   { header: 'Edit', type: 'edit', filterable: false },

  //   { field: 'srNo', header: 'Sr No', filterable: false },
  //   { header: 'Designation Name', field: 'designationName', filterable: true },
  // ];
  selectedFilters = {
    designationName: true,
    isActive: true,
    createdDate: true,
  };

  onRowExpand(id: number | null) {
    if (!id) {
      this.expandedDetails = null;
      return;
    }

    this.httpapiService.getDepartmentView(id, 'json')?.subscribe({
      next: (res: any) => {
        this.expandedDetails = res?.data?.[0] ?? null;
      },
      error: () => {
        this.expandedDetails = null;
      },
    });
  }

  handleMoreAction(action: 'pdf' | 'xlsx' | 'print') {
    if (!this.expandedDetails?.departmentId) {
      return;
    }

    const id = this.expandedDetails.departmentId;

    if (action === 'print') {
      window.print();
      return;
    }

    this.httpapiService.getDepartmentView(id, action).subscribe((blob) => {
      const fileURL = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = fileURL;
      a.download = `department_${id}.${action}`;
      a.click();

      window.URL.revokeObjectURL(fileURL);
    });
  }

  fetchData(): void {
    this.isLoading = true;

    const isActive = this.activeTab === 'active';

    this.apiService
      .getDepartmenttiondetail2(this.currentPage, this.pageSize, isActive)
      .subscribe(
        (response: any) => {
          this.isLoading = false;

          // API data
          this.allDesignations =
            response.data.content ?? response.content ?? response;

          this.totalRecords = response.data.totalElements;

          // ✅ DO NOT FILTER AGAIN
          this.filteredData = [...this.allDesignations];

          // Generate columns
          if (this.filteredData.length > 0) {
            this.columns = Object.keys(this.filteredData[0]).map((key) => {
              if (key === 'isActive') {
                return {
                  header: 'Status',
                  field: key,
                  type: 'status',
                  filterable: true,
                };
              }
              return {
                header: this.formatHeader(key),
                field: key,
                filterable: true,
              };
            });

            this.columns.unshift({ type: 'checkbox', filterable: false });
          }

          this.displayedDepartments = this.filteredData.map(
            (item: any, index: number) => ({
              ...item,
              idNumber: index + 1,
            })
          );
          this.filterColumns();

          this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
          this.updateVisiblePages();
        },
        (error) => {
          this.isLoading = false;
          Swal.fire('Error', 'Failed to load data', 'error');
        }
      );
  }

  onSort(e: any) {
    const { field, direction } = e;

    this.displayedDepartments = [...this.displayedDepartments].sort((a, b) => {
      if (a[field] < b[field]) return direction === 'asc' ? -1 : 1;
      if (a[field] > b[field]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    // this.applySortAndGroup();
  }

  onGroup(e: any) {
    const { field, direction } = e;

    console.log('Grouping by:', field, direction);

    // 1. Extract groups
    const groups = new Map();

    this.displayedDepartments.forEach((row) => {
      const key = row[field];
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(row);
    });

    // 2. Sort group keys
    const sortedKeys = [...groups.keys()].sort((a, b) => {
      if (a < b) return direction === 'asc' ? -1 : 1;
      if (a > b) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    // 3. Flatten groups back into data array
    const groupedData: any[] = [];

    sortedKeys.forEach((key) => {
      groupedData.push({
        __group: true, // Group header marker
        __groupKey: key, // Display group label
      });

      groupedData.push(...groups.get(key));
    });

    this.displayedDepartments = groupedData; // Push grouped output to table
  }
  // Optional: Convert key like "designationName" => "Designation Name"
  formatHeader(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
  }

  openFilterPanel() {
    this.showFilterPanel = true;
  }

  applyFilter(filters: any) {
    this.activeFilters = filters;

    this.filteredData = this.departmentName.filter((item) => {
      return Object.keys(filters).every((key) => {
        const filterValue = filters[key];
        const itemValue = item[key];

        // If no value entered → skip filtering
        if (!filterValue || filterValue === '' || filterValue?.length === 0) {
          return true;
        }

        // TEXT FILTER
        if (typeof itemValue === 'string') {
          return itemValue.toLowerCase().includes(filterValue.toLowerCase());
        }

        // BOOLEAN FILTER → child sends array like [true] or [false]
        if (typeof itemValue === 'boolean' && Array.isArray(filterValue)) {
          return filterValue.includes(itemValue);
        }

        // DATE FILTER
        if (this.isValidDate(itemValue) && this.isValidDate(filterValue)) {
          return (
            new Date(itemValue).toDateString() ===
            new Date(filterValue).toDateString()
          );
        }

        return true;
      });
    });

    // Update table display numbering
    this.displayedDepartments = this.filteredData.map(
      (item: any, i: number) => ({
        ...item,
        idNumber: i + 1,
      })
    );
  }
  isValidDate(value: any): boolean {
    const date = new Date(value);
    return !isNaN(date.getTime());
  }

  setActiveTab(tab: 'active' | 'inactive'): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.fetchData();
  }

  toggleStatus(data: any): void {
    const action = data.isActive ? 'inactive' : 'active';
    const confirmButtonColor = data.isActive ? '#d33' : '#3085d6';
    Swal.fire({
      title: `Are you sure?`,
      text: `Do you want to ${action} this record?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor,
      cancelButtonColor: '#6c757d',
      confirmButtonText: `Yes, ${action} it!`,
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        const previousStatus = data.isActive;
        data.isActive = !data.isActive;
        this.httpapiService
          .updateStatus(data.departmentId, data.isActive)
          .subscribe(
            () => {
              this.filterChemicalData();
              this.fetchData();
              Swal.fire({
                icon: 'success',
                title: `Record ${action}d successfully!`,
                timer: 1500,
                showConfirmButton: false,
                toast: true,
                position: 'bottom-end',
              });
            },
            (error) => {
              data.isActive = previousStatus;
              Swal.fire({
                icon: 'error',
                title: 'Error updating status',
                timer: 2000,
                showConfirmButton: false,
                toast: true,
                position: 'bottom-end',
              });
            }
          );
      }
    });
  }

  onSelectionChanged(checked: boolean, id: number) {
    if (checked) {
      if (!this.selectedRowIds.includes(id)) {
        this.selectedRowIds.push(id);
      }
    } else {
      this.selectedRowIds = this.selectedRowIds.filter((x) => x !== id);
    }
  }
  filterChemicalData(): void {
    this.displayedDepartments =
      this.activeTab === 'active'
        ? this.departmentName.filter((item) => item.isActive)
        : this.departmentName.filter((item) => !item.isActive);
  }

  selectAllRows(checked: boolean) {
    if (checked) {
      this.selectedRowIds = this.displayedDepartments.map(
        (r) => r.departmentId
      );
    } else {
      this.selectedRowIds = [];
    }
  }
  deleteDepartment(departmentId: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.httpapiService.deletesingleDepartmentlist(departmentId).subscribe(
        () => {
          this.fetchData(); // refresh table
        },
        (error) => {
          console.error('Error deleting department', error);
        }
      );
    }
  }

  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }

  onMultipleDelete() {
    if (this.selectedRowIds.length === 0) {
      alert('Please select at least one record');
      return;
    }

    if (!confirm('Are you sure you want to delete selected records?')) {
      return;
    }

    this.httpapiService
      .deletemultiplecheckDepartmentlist(this.selectedRowIds)
      .subscribe({
        next: () => {
          alert('Deleted successfully');
          this.selectedRowIds = [];

          this.fetchData();
          // this.getDepartmentList(); // reload data
        },
        error: (err) => {
          console.error(err);
          alert('Delete failed');
        },
      });
  }
  // deleteMultipleSelected(departmentIds: number[]): void {
  //   if (!departmentIds.length) return;
  //   Swal.fire({
  //     title: 'Are you sure?',
  //     text: 'Do you want to delete the selected records?',
  //     icon: 'warning',
  //     showCancelButton: true,
  //     confirmButtonColor: '#d33',
  //     cancelButtonColor: '#6c757d',
  //     confirmButtonText: 'Yes, delete!',
  //     cancelButtonText: 'Cancel',
  //   }).then((result) => {
  //     if (result.isConfirmed) {
  //       this.httpapiService
  //         .deletemultiplecheckDepartmentlist(departmentIds)
  //         .subscribe(
  //           () => {
  //             this.selectedRowIds = [];
  //             this.fetchData();
  //             Swal.fire({
  //               icon: 'success',
  //               title: 'Deleted successfully',
  //               timer: 2000,
  //               showConfirmButton: false,
  //               toast: true,
  //               position: 'bottom-end',
  //             });
  //           },
  //           (error) => {
  //             Swal.fire({
  //               icon: 'error',
  //               title: 'Error deleting records',
  //               timer: 2000,
  //               showConfirmButton: false,
  //               toast: true,
  //               position: 'bottom-end',
  //             });
  //           }
  //         );
  //     } else {
  //       this.selectedRowIds = [];
  //     }
  //   });
  // }

  exportSelectedExcel(ids: number[]): void {
    this.exportFile(ids, 'xlsx');
  }

  exportSelectedPdf(ids: number[]): void {
    this.exportFile(ids, 'pdf');
  }

  private exportFile(ids: number[], format: 'xlsx' | 'pdf') {
    this.httpapiService.exportDepartment(format).subscribe({
      next: (blob: Blob) => {
        const fileType =
          format === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : 'application/pdf';

        const fileName =
          format === 'xlsx'
            ? 'Department_export.xlsx'
            : 'Department_export.pdf';

        const fileBlob = new Blob([blob], { type: fileType });

        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(fileBlob);
        link.download = fileName;
        link.click();
        window.URL.revokeObjectURL(link.href);
      },
      error: (err) => {
        console.error('Export failed', err);
      },
    });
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
    this.router.navigate(['hrms/department-form']);
  }

  editIconClick(departmentId: any) {
    this.router.navigate(['hrms/department-form/edit', departmentId]);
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

  onPageSizeChanged(size: number) {
    this.pageSize = size;
    this.currentPage = 1; // reset to first page
    this.fetchData(); // reload API data
  }

  updateVisiblePages(): void {
    const maxPagesToShow = 5;
    this.visiblePages = [];
    if (this.totalPages <= maxPagesToShow) {
      this.visiblePages = Array.from(
        { length: this.totalPages },
        (_, i) => i + 1
      );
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
      this.visiblePages = Array.from(
        { length: endPage - startPage + 1 },
        (_, i) => startPage + i
      );
    }
  }
}
