import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { DesignationService } from 'src/app/services/hrms/designation.service';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import { LocationService } from 'src/app/services/hrms/location.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.css'],
})
export class LocationComponent implements OnInit {
  // @ViewChild(DxDataGridComponent, { static: false })
  // dataGrid!: DxDataGridComponent;
  filteredColumns: any[] = [];
  locationName: any[] = [];
  displayedLocations: any[] = [];
  selectedRowIds: any[] = [];
  // pageSize: number = 10;
  // currentPage: number = 1;
  // totalPages: number = 0;
  visiblePages: number[] = [];
  // pageSizes: number[] = [10, 20, 50, 100];
  // totalRecords: number = 0;
  isLoading: boolean = false;
  allLocations: any[] = [];
  filteredData: any[] = [];

  currentPage = 1;
  columns: any[] = [];
  pageSize = 10;
  pageSizes: any = [5, 10, 20, 50, 100];
  totalPages = 1;
  totalRecords = 0;
  activeTab: 'active' | 'inactive' = 'active';
  filterable: true | false;
  sortField: string | null = null;
  sortDirection: 'asc' | 'desc' | null = null;

  groupField: string | null = null;
  groupDirection: 'asc' | 'desc' | null = null;

  constructor(
    private apiService: EmployeeService,
    private httpapiService: LocationService,
    private router: Router
  ) {
    this.editIconClick = this.editIconClick.bind(this);
  }
  selectedFilters = {
    designationName: true,
    isActive: true,
    createdDate: true,
  };

  ngOnInit(): void {
    this.fetchData();
  }

    filterColumns() {
    this.apiService.getFilterColumnsForLocation().subscribe((response: any) => {
      this.filteredColumns = response.data;
    });
  }
  fetchData(): void {
    this.isLoading = true;

    const isActive = this.activeTab === 'active';

    this.apiService
      .getLocationDetail2(this.currentPage, this.pageSize, isActive)
      .subscribe(
        (response: any) => {
          this.isLoading = false;

          // ✅ SAME API PATTERN AS DESIGNATION
          this.allLocations =
            response.data.content ?? response.data.content ?? response;

          this.totalRecords = response.data?.totalElements ?? 0;

          // ✅ DO NOT FILTER AGAIN (important for pagination)
          this.filteredData = [...this.allLocations];

          // ✅ Generate columns dynamically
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
this.filterColumns();
            // Checkbox column (same as designation)
            this.columns.unshift({ type: 'checkbox', filterable: false });
          }

          // ✅ Display data with Sr No
          this.displayedLocations = this.filteredData.map(
            (item: any, index: number) => ({
              ...item,
              idNumber: index + 1,
            })
          );

          // SAME AS DESIGNATION
          this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
          this.updateVisiblePages();
        },
        (error) => {
          this.isLoading = false;
          Swal.fire('Error', 'Failed to load data', 'error');
        }
      );
  }
  expandedDetails: any = null;
  onRowExpand(id: number | null) {
    if (!id) {
      this.expandedDetails = null;
      return;
    }

    this.httpapiService.getlocationView(id, 'json')?.subscribe({
      next: (res: any) => {
        this.expandedDetails = res?.data?.[0] ?? null;
      },
      error: () => {
        this.expandedDetails = null;
      },
    });
  }
  handleMoreAction(action: 'pdf' | 'xlsx' | 'print') {
    if (!this.expandedDetails?.locationId) {
      return;
    }

    const id = this.expandedDetails.locationId;

    if (action === 'print') {
      window.print();
      return;
    }

    this.httpapiService.getlocationView(id, action).subscribe((blob) => {
      const fileURL = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = fileURL;
      a.download = `location_${id}.${action}`;
      a.click();

      window.URL.revokeObjectURL(fileURL);
    });
  }
  onSort(e: any) {
    const { field, direction } = e;

    this.displayedLocations = [...this.displayedLocations].sort((a, b) => {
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

    this.displayedLocations.forEach((row) => {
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

    this.displayedLocations = groupedData; // Push grouped output to table
  }
  // Optional: Convert key like "designationName" => "Designation Name"
  formatHeader(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
  }
  showFilterPanel = false;
  openFilterPanel() {
    this.showFilterPanel = true;
  }
  activeFilters: any = {};
  applyFilter(filters: any) {
    this.activeFilters = filters;

    this.filteredData = this.locationName.filter((item) => {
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
    this.displayedLocations = this.filteredData.map((item: any, i: number) => ({
      ...item,
      idNumber: i + 1,
    }));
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
          .updateStatus(data.locationId, data.isActive)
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
    this.displayedLocations =
      this.activeTab === 'active'
        ? this.locationName.filter((item) => item.isActive)
        : this.locationName.filter((item) => !item.isActive);
  }

  selectAllRows(checked: boolean) {
    if (checked) {
      this.selectedRowIds = this.displayedLocations.map((r) => r.locationId);
    } else {
      this.selectedRowIds = [];
    }
  }
  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }
  deleteLocation(locationId: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.httpapiService.deletesinglelocationlist(locationId).subscribe(
        () => {
          this.fetchData(); // refresh table
        },
        (error) => {
          console.error('Error deleting department', error);
        }
      );
    }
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
      .deletemultiplecheckLocationlist(this.selectedRowIds)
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

  // deleteMultipleSelected(locationIds: any[]): void {
  //   if (!locationIds.length) return;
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
  //         .deletemultiplecheckLocationlist(locationIds)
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
    this.httpapiService.exportLocation(format).subscribe({
      next: (blob: Blob) => {
        const fileType =
          format === 'xlsx'
            ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            : 'application/pdf';

        const fileName =
          format === 'xlsx' ? 'Location_export.xlsx' : 'Location_export.pdf';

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
  addUser() {
    this.router.navigate(['hrms/location-form']);
  }

  editIconClick(locationId: any) {
    this.router.navigate(['hrms/location-form/edit', locationId]);
  }
}