import { query } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { DesignationService } from 'src/app/services/hrms/designation.service';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import { LocationService } from 'src/app/services/hrms/location.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
})
export class EmployeeListComponent implements OnInit {
  selectedRowIds: any[] = [];

  employeename: any[] = [];
  locationName: any[] = [];
  displayedemployee: any[] = [];
  // pageSize: number = 10;
  // currentPage: number = 1;
  // totalPages: number = 0;
  visiblePages: number[] = [];
  // pageSizes: number[] = [10, 20, 50, 100];
  // totalRecords: number = 0;
  isLoading: boolean = false;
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

  filteredColumns: any[] = [];

  constructor(
    private apiService: EmployeeService,
    private httpapiService: LocationService,
    private router: Router
  ) {
    this.editIconClick = this.editIconClick.bind(this);
  }

  ngOnInit(): void {
    this.fetchData();

  
  }
    filterColumns() {
    this.apiService.getFilterColumns().subscribe((response: any) => {
      this.filteredColumns = response.data;
    });
  }
  addUser() {
    this.router.navigate(['hrms/employee-form']);
  }

  fetchData(): void {
    this.isLoading = true;

    this.apiService.getEmployeeslistdataByStatus(this.currentPage, this.pageSize).subscribe(
      (response: any) => {
        this.isLoading = false;

        // Full data from API
        this.employeename = response.data.content ?? response.data.content;
        this.totalRecords = this.employeename.length;
        this.filterColumns();
        // Calculate total pages

        // 1️⃣ Apply pagination slicing
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const paginatedData = this.employeename.slice(startIndex, endIndex);

        // 2️⃣ Assign final data for table
        this.displayedemployee = paginatedData.map(
          (item: any, index: number) => ({
            ...item,
            idNumber: startIndex + index + 1,
          })
        );

        // 3️⃣ Generate columns
        if (this.displayedemployee.length > 0) {
          this.columns = Object.keys(this.displayedemployee[0]).map((key) => {
            if (key === 'isActive') {
              return {
                header: 'Status',
                field: key,
                type: 'status',
                filterable: true,
              };
            } else if (key === 'idNumber') {
              return { field: key, header: 'Sr No', filterable: false };
            }
            return {
              header: this.formatHeader(key),
              field: key,
              filterable: true,
            };
          });

          this.columns.unshift({
            header: '',
            type: 'checkbox',
            filterable: false,
          });
          this.columns.push({
            header: 'Edit',
            type: 'edit',
            filterable: false,
          });
        }
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        // Update page numbers shown (1,2,3,4,5...)
        this.updateVisiblePages();
      },
      (error) => {
        console.error('Error:', error);
      }
    );
  }

  onSort(e: any) {
    const { field, direction } = e;

    this.displayedemployee = [...this.displayedemployee].sort((a, b) => {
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

    this.displayedemployee.forEach((row) => {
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

    this.displayedemployee = groupedData; // Push grouped output to table
  }

  // applySortAndGroup() {
  //   let data = [...this.displayedLocations];

  //   // ---- SORTING ----
  //   if (this.sortField) {
  //     data.sort((a, b) => {
  //       // const valA = a[this.sortField];
  //       // const valB = b[this.sortField];

  //       if (this.sortDirection === 'asc') {
  //         return valA > valB ? 1 : -1;
  //       } else {
  //         return valA < valB ? 1 : -1;
  //       }
  //     });
  //   }

  //   // ---- GROUPING ----
  //   if (this.groupField) {
  //     data = data.sort((a, b) => {
  //       const valA = a[this.groupField];
  //       const valB = b[this.groupField];

  //       if (this.groupDirection === 'asc') {
  //         return valA > valB ? 1 : -1;
  //       } else {
  //         return valA < valB ? 1 : -1;
  //       }
  //     });
  //   }

  //   this.displayedLocations = data;
  // }

  // Optional: Convert key like "locationName" -> "Location Name"
  formatHeader(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
  }

  setActiveTab(tab: 'active' | 'inactive') {
    this.activeTab = tab;
    this.fetchData(); // reload data based on tab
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

  filterChemicalData(): void {
    this.displayedemployee =
      this.activeTab === 'active'
        ? this.displayedemployee.filter((item) => item.isActive)
        : this.displayedemployee.filter((item) => !item.isActive);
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
      this.selectedRowIds = this.displayedemployee.map((r) => r.employeeId);
    } else {
      this.selectedRowIds = [];
    }
  }

  isRowSelected(id: number): boolean {
    return this.selectedRowIds.includes(id);
  }
  editIconClick(employeeId: any) {
    console.log('Editing record:', employeeId);
    this.router.navigate(['hrms/employee-form/edit/', employeeId]);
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

  deleteMultipleSelected(locationIds: any[]): void {
    if (!locationIds.length) return;
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete the selected records?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete!',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.httpapiService
          .deletemultiplecheckLocationlist(locationIds)
          .subscribe(
            () => {
              this.selectedRowIds = [];
              // this.fetchData();
              Swal.fire({
                icon: 'success',
                title: 'Deleted successfully',
                timer: 2000,
                showConfirmButton: false,
                toast: true,
                position: 'bottom-end',
              });
            },
            (error) => {
              Swal.fire({
                icon: 'error',
                title: 'Error deleting records',
                timer: 2000,
                showConfirmButton: false,
                toast: true,
                position: 'bottom-end',
              });
            }
          );
      } else {
        this.selectedRowIds = [];
      }
    });
  }

  exportSelectedExcel(new_join_ids: number[]): void {
    // Filter the data to include only the selected items
    // const selectedData = this.newJoiningData.filter((item) =>
    //   new_join_ids.includes(item.new_join_id)
    // );
    // // Modify the data structure to match the Excel export format
    // const filteredData = selectedData.map((item) => ({
    //   employeeId: item.employeeId,
    //   employeeFullName: item.employeeFullName,
    //   empDesignation: item.empDesignation,
    //   empJoiningDate: this.customdateformatPipe.transform(item.empJoiningDate),
    //   gender: item.gender,
    //   empLocation: item.empLocation,
    //   empBirthdate: this.customdateformatPipe.transform(item.empBirthdate),
    //   appointment: item.appointment,
    // }));
    // Prepare headers for the Excel file
    // const headers = this.visibleColumns;
    // // Convert data and headers to worksheet
    // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData, {
    //   header: headers,
    // });
    // Create workbook
    // const workbook: XLSX.WorkBook = {
    //   Sheets: { data: worksheet },
    //   SheetNames: ['data'],
    // };
    // Convert workbook to buffer
    // const excelBuffer: any = XLSX.write(workbook, {
    //   bookType: 'xlsx',
    //   type: 'array',
    // });
    // Save buffer as Excel file
    // this.saveAsExcelFile(excelBuffer, 'exported_data');
  }

  exportSelectedPdf(selectedRowIds: number[]): void {
    // const selectedData = this.employeeListData.filter((item) =>
    //   selectedRowIds.includes(item.employeeListId)
    // );
    // const filteredData = selectedData.map((item) => ({
    //   employeeId: item.employeeId,
    //   employeeFullName: item.employeeFullName,
    //   empDesignation: item.empDesignation,
    //   empJoiningDate: this.customdateformatPipe.transform(item.empJoiningDate),
    //   gender: item.gender,
    //   empLocation: item.empLocation,
    //   empBirthdate: this.customdateformatPipe.transform(item.empBirthdate),
    //   appointment: item.appointment,
    // }));
    // console.log('selected_id', selectedRowIds);
    // if (this.dataGrid && selectedRowIds.length > 0) {
    //   // const selectedRowsData = this.dataGrid.instance.getSelectedRowsData();
    //   // console.log('Selected Rows Data:', selectedRowsData);
    //   // const filteredData = filteredData.filter((row) =>
    //   //   selectedRowIds.includes(row.employeeId)
    //   // );
    //   const columns = Object.keys(filteredData[0]);
    //   console.log('Columns:', columns);
    //   const rows = filteredData.map((row) => Object.values(row));
    //   console.log('Rows:', rows);
    //   const doc = new jsPDF();
    //   try {
    //     (doc as any).autoTable({
    //       head: [columns],
    //       body: rows,
    //     });
    //     doc.save('EmployeeList.pdf');
    //   } catch (error) {
    //     console.error('Error generating PDF:', error);
    //     // Handle error (e.g., display error message to user)
    //   }
    // }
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
  rowClicked(event: any) {
    if (event && event.id) {
      this.router.navigate(['hrms/employee-form/edit', event.id]);
    }
  }
 onRowEvent(event: any) {
    // 1️⃣ Always handle selection
    this.onSelectionChanged(event.checked, event.id);
  console.log('Row event:', event);
    // 2️⃣ Open edit only when full row is clicked
    if (event.source === 'row' && event.id) {
      this.router.navigate(['hrms/employee-form/edit', event.id]);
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
    const clickedRow = this.displayedemployee[rowIndex];

    if (!clickedRow) return;

    const empId = clickedRow.id;

    if (empId) {
      this.router.navigate(['hrms/employee-form/edit/' + empId],
        { queryParams: { empId: clickedRow.employeeId } }
      );
    }
  }
}
