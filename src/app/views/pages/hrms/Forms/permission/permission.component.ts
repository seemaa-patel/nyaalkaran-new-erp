import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { DesignationService } from 'src/app/services/hrms/designation.service';

import { PermissionService } from 'src/app/services/hrms/permission.service';

@Component({
  selector: 'app-permission',
  templateUrl: './permission.component.html',
  styleUrls: ['./permission.component.scss'],
})
export class PermissionComponent implements OnInit {
  customdateformatPipe: any;

  constructor(private service: PermissionService, private router: Router) {}
  isLoading: boolean = false;
  permissionData: any[] = [];
  selectedRowIds: any[] = [];
  filteredColumns: any[] = [];
  totalRecords = 0;
  currentPage = 1;
  pageSize = 10;
  pageSizes: any = [5, 10, 20, 50, 100];
  columns: any[] = [];
  displayedpermission: any[] = [];
  totalPages = 1;
  visiblePages: number[] = [];

  ngOnInit(): void {
    this.fetchData();
  }
  addUser() {
    this.router.navigate(['hrms/permission-form']);
  }
  filterColumns() {
    // this.apiService.getFilterColumns().subscribe((response: any) => {
    //   this.filteredColumns = response.data;
    // });
  }
  fetchData(): void {
    this.isLoading = true;

    this.service.getpermissiondetail().subscribe(
      (response: any) => {
        this.isLoading = false;

        // ✅ Full data from API
        this.permissionData = response.data ?? response.data;

        this.totalRecords = this.permissionData.length;
        this.filterColumns();

        // 1️⃣ Pagination slicing
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;

        const paginatedData = this.permissionData.slice(startIndex, endIndex);
        this.displayedpermission = paginatedData;
        // 2️⃣ Assign final displayed data with Sr No + date format
        // this.displayedpermission = paginatedData.map(
        //   (item: any, index: number) => ({
        //     ...item,
        //     idNumber: startIndex + index + 1,
        //     date: this.customdateformatPipe.transform(item.date),
        //   })
        // );

        // 3️⃣ Generate dynamic columns
        if (this.displayedpermission.length > 0) {
          this.columns = Object.keys(this.displayedpermission[0]).map((key) => {
            if (key === 'idNumber') {
              return {
                header: 'Sr No',
                field: key,
                filterable: false,
              };
            }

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

          // Checkbox column
          this.columns.unshift({
            header: '',
            type: 'checkbox',
            filterable: false,
          });

          // Edit column
          this.columns.push({
            header: 'Edit',
            type: 'edit',
            filterable: false,
          });
        }

        // 4️⃣ Pagination info
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        this.updateVisiblePages();
      },
      (error) => {
        this.isLoading = false;
        console.error('Error fetching permission data:', error);
      }
    );
  }
  formatHeader(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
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
  onSort(e: any) {
    const { field, direction } = e;

    this.displayedpermission = [...this.displayedpermission].sort((a, b) => {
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

    this.displayedpermission.forEach((row) => {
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

    this.displayedpermission = groupedData; // Push grouped output to table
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

  selectAllRows(checked: boolean) {
    if (checked) {
      this.selectedRowIds = this.displayedpermission.map((r) => r.id);
    } else {
      this.selectedRowIds = [];
    }
  }

  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }
  editIconClick(id: any) {
    this.router.navigate(['hrms/permission-form/edit', id]);
  }

  onPageChanged(page: number): void {
    if (page > 0 && page <= this.totalPages) {
      this.currentPage = page;
      this.fetchData();
      this.updateVisiblePages(); // IMPORTANT
    }
  }
  onNextPageSet(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.fetchData();
      this.updateVisiblePages();
    }
  }

  onPreviousPageSet(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.fetchData();
      this.updateVisiblePages();
    }
  }

  onFirstPage(): void {
    if (this.currentPage > 1) {
      this.currentPage = 1;
      this.fetchData();
      this.updateVisiblePages();
    }
  }

  onLastPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage = this.totalPages;
      this.fetchData();
      this.updateVisiblePages();
    }
  }

  onPageSizeChanged(size: number) {
    this.pageSize = size;
    this.currentPage = 1; // reset to first page
    this.fetchData(); // reload API data
  }
  onMultipleDelete() {
    if (this.selectedRowIds.length === 0) {
      alert('Please select at least one record');
      return;
    }

    if (!confirm('Are you sure you want to delete selected records?')) {
      return;
    }

    this.service
      .deletemultiplecheckpermissionlist(this.selectedRowIds)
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
  // deleteMultipleSelected(id: any[]): void {
  //   if (!id.length) return;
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
  //       this.service.deletemultiplecheckpermissionlist(id).subscribe(
  //         () => {
  //           this.selectedRowIds = [];
  //           // this.fetchData();
  //           Swal.fire({
  //             icon: 'success',
  //             title: 'Deleted successfully',
  //             timer: 2000,
  //             showConfirmButton: false,
  //             toast: true,
  //             position: 'bottom-end',
  //           });
  //         },
  //         (error) => {
  //           Swal.fire({
  //             icon: 'error',
  //             title: 'Error deleting records',
  //             timer: 2000,
  //             showConfirmButton: false,
  //             toast: true,
  //             position: 'bottom-end',
  //           });
  //         }
  //       );
  //     } else {
  //       this.selectedRowIds = [];
  //     }
  //   });
  // }
  deleteDepartment(id: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.service.deletesinglepermission(id).subscribe(
        () => {
          this.fetchData(); // refresh table
        },
        (error) => {
          console.error('Error deleting department', error);
        }
      );
    }
  }

  rowClicked(event: any) {
    if (event && event.id) {
      this.router.navigate(['hrms/permission-form/edit', event.id]);
    }
  }
  onRowEvent(event: any) {
    // 1️⃣ Always handle selection
    this.onSelectionChanged(event.checked, event.id);
    console.log('Row event:', event);
    // 2️⃣ Open edit only when full row is clicked
    if (event.source === 'row' && event.id) {
      this.router.navigate(['hrms/permission-form/edit', event.id]);
    }
  }
  detectRowClick(event: any) {
    const row = event.target.closest('tr');

    // not clicked on a table row
    if (!row) return;

    // get row index inside tbody
    const rowIndex = Array.from(row.parentNode.children).indexOf(row);

    // safety check
    if (rowIndex < 0) return;

    // find employee ID from displayedemployee[]
    const clickedRow = this.displayedpermission[rowIndex];

    if (!clickedRow) return;

    const empId = clickedRow.id;

    if (empId) {
      this.router.navigate(['hrms/employee-form/edit/' + empId], {
        queryParams: { empId: clickedRow.employeeId },
      });
    }
  }
  exportSelectedExcel(ids: number[]): void {
    this.exportFile(ids, 'xlsx');
  }

  exportSelectedPdf(ids: number[]): void {
    this.exportFile(ids, 'pdf');
  }

  private exportFile(ids: number[], format: 'xlsx' | 'pdf') {
    this.service.exportPermission(format).subscribe({
      next: (blob: Blob) => {
        const fileType =
          format === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : 'application/pdf';

        const fileName =
          format === 'xlsx'
            ? 'permission_export.xlsx'
            : 'permission_export.pdf';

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
  expandedDetails: any = null;
  onRowExpand(id: number | null) {
    if (!id) {
      this.expandedDetails = null;
      return;
    }

    this.service.getPermissionView(id, 'json')?.subscribe({
      next: (res: any) => {
        this.expandedDetails = res?.data?.[0] ?? null;
      },
      error: () => {
        this.expandedDetails = null;
      },
    });
  }

  handleMoreAction(action: 'pdf' | 'xlsx' | 'print') {
    if (!this.expandedDetails?.id) {
      return;
    }

    const id = this.expandedDetails.id;

    if (action === 'print') {
      window.print();
      return;
    }

    this.service.getPermissionView(id, action).subscribe((blob) => {
      const fileURL = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = fileURL;
      a.download = `permission_${id}.${action}`;
      a.click();

      window.URL.revokeObjectURL(fileURL);
    });
  }
}
