import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService } from 'src/app/services/hrms/department.service';
import { DesignationService } from 'src/app/services/hrms/designation.service';
import { EmployeeService } from 'src/app/services/hrms/employee.service';
import { LocationService } from 'src/app/services/hrms/location.service';
import Swal from 'sweetalert2';

export interface TableColumn {
  header: string;
  field?: string; // for normal text columns
  type?: 'status' | 'checkbox'; // special UI
}

@Component({
  selector: 'app-report-table',
  templateUrl: './report-table.component.html',
  styleUrls: ['./report-table.component.scss'],
})
export class ReportTableComponent {
  @Output() multiedit = new EventEmitter<void>();
  @Output() multidelete = new EventEmitter<void>();
  @Output() print = new EventEmitter<void>();
  @Output() export = new EventEmitter<void>();
  filterFields: any[] = [];
  filters: any = {};
  filteredData: any[] = [];
  openRowId: any = null;

  showColumnPanel = false;
  @Output() viewSelected = new EventEmitter<number[]>();
  allSelected = false;
  detailKeys: string[] = [];

  @Input() columns: any[] = [];
  @Input() filteredColumns: any[] = [];
  @Input() selectedFilters: any = {};
  @Input() detailData: any = null;
  @Output() rowExpand = new EventEmitter<number | null>();

  @Input() data: any[] = [];
  @Input() showFilter: boolean = false; // <-- Add this
  @Input() isLoading: boolean = false;
  @Output() openFilter = new EventEmitter<void>();
  @Input() selectedIds: any[] = [];
  @Input() idField: string = 'id'; // dynamic unique id key (locationId / userId etc.)

  @Output() selectAllChange: any = new EventEmitter<boolean>();
  @Output() selectedFiltersChange = new EventEmitter<any>();
  @Output() rowSelectChange = new EventEmitter<any>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() statusToggle = new EventEmitter<any>();
  @Input() activeTab: 'active' | 'inactive' = 'active';
  @Input() showActiveInactive: boolean = true; // optional toggle to hide tabs
  @Output() tabChange = new EventEmitter<'active' | 'inactive'>();
  // Pagination Inputs
  @Input() totalRecords: number = 0;
  @Input() pageSize: number = 10;
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() pageSizes: number[] = [5, 10, 20, 50, 100];

  // Pagination Outputs
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() firstPage = new EventEmitter<void>();
  @Output() lastPage = new EventEmitter<void>();
  @Output() previousPageSet = new EventEmitter<void>();
  @Output() nextPageSet = new EventEmitter<void>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<any>();
  @Output() groupChange = new EventEmitter<any>();
  // selectedIds: number[] = []; // stores selected row IDs
  // allSelected = false; // tracks select all checkbox
  showHeaderActionPanel = false;
  panelX = 0;
  panelY = 0;

filterValues: { [key: string]: any } = {}; // Store the values entered for each column


masterDropdownOpen: any = {};
masterSearchControls: any = {};
masterData: any = {};
filteredMasterData: any = {};
selectedMasterNames: any = {};
selectedOperators: any = {};
routePage: any = '';

  constructor(private departmentService:DepartmentService, 
    private router: Router, 
    private activatedRoute: ActivatedRoute,
  private employeeService:EmployeeService,
  private locationService:LocationService,
private designationService:DesignationService) {
    console.log('this.filteredColumns', this.filteredColumns);
    console.log('this.data', this.data);
    // this.routePage = this.router.url;
     const url = this.router.url;

  if (url.includes('location-list')) {
    this.routePage = 'location';
  } else if (url.includes('designation-list')) {
    this.routePage = 'designation';
  } else if (url.includes('department-list')) {
    this.routePage = 'department';
  }
    console.log('Current route:', this.routePage);

  }
  onEdit() {
    this.multiedit.emit();
  }

  onDelete() {
    this.multidelete.emit();
  }

  onPrint() {
    this.print.emit();
  }

  onExport() {
    this.export.emit();
  }
  onRowCheckboxChange(event: any, id: number) {
    const checked = event.target.checked;

    this.rowSelectChange.emit({ checked, id });

    // check if all rows are now selected
    const allIds = this.data.map((d) => d[this.idField]);
    this.allSelected = allIds.every((x) => this.selectedIds.includes(x));
  }

  onHeaderCheckboxChange(event: any) {
    const checked = event.target.checked;

    this.allSelected = checked; // update header checkbox state
    this.selectAllChange.emit(checked); // send to parent
  }

  // selectedFilters: any = {};
  openHeader: string | null = null;
  visiblePages: number[] = [];
  toggleHeaderDropdown(col: any) {
    if (this.openHeader === col.field) {
      this.openHeader = null; // close dropdown
    } else {
      this.openHeader = col.field; // open dropdown
    }
  }
  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: any) {
    if (!event.target.closest('.header-cell')) {
      this.openHeader = null;
    }
  }
  onSelectAllChange(checked: boolean) {
    this.allSelected = checked;

    if (checked) {
      this.selectedIds = this.data.map((row) => row[this.idField]);
      console.log('All rows selected, selectedIds:', this.selectedIds);
    } else {
      this.selectedIds = [];
    }
  }

  sortAsc(col: { field: any }) {
    console.log('Sorting ascending by:', col.field);
    this.sortChange.emit({ field: col.field, direction: 'asc' });
    this.openHeader = null;
  }
  sortDesc(col: { field: any }) {
    this.sortChange.emit({ field: col.field, direction: 'desc' });
    this.openHeader = null;
  }
  groupByAsc(col: { field: any }) {
    this.groupChange.emit({ field: col.field, direction: 'asc' });
    this.openHeader = null;
  }
  toggleHeaderActionPanel(data: any) {
    console.log('Toggling header action panel', data);
    this.showHeaderActionPanel = !this.showHeaderActionPanel;
  }

  groupByDesc(col: any) {
    this.groupChange.emit({ field: col.field, direction: 'desc' });
    this.openHeader = null;
  }
  changeTab(tab: 'active' | 'inactive') {
    if (this.activeTab === tab) return;
    this.activeTab = tab;
    this.tabChange.emit(tab);
  }

  // helper for selection check (if you already have similar, keep it)
  isSelected(id: any) {
    return this.selectedIds.includes(id);
  }
  originalData: any[] = [];

  ngOnChanges(changes: SimpleChanges) {
    console.log('changes', changes);
    this.updateVisiblePages();

  if (changes['data'] && changes['data'].currentValue) {
    // ✅ store original data only once
    this.originalData = [...changes['data'].currentValue];
    this.data = [...changes['data'].currentValue];
    }
    if (this.detailData) {
      console.log('this.detailData', this.detailData);
      this.detailKeys = Object.keys(this.detailData);
    }
    // ⭐ Initialize 'visible' only if not already added
    if (this.columns && this.columns.length > 0) {
    this.columns = this.columns.map(col => ({
        ...col,
        visible: col.visible !== undefined ? col.visible : true,
      }));
    }

    if (this.data.length > 0) {
      this.generateFilters();
    }
  }

  toggleDropdown(row: any) {
    this.openRowId =
      this.openRowId === row[this.idField] ? null : row[this.idField];
  }

  isDropdownOpen(row: any) {
    return this.openRowId === row[this.idField];
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.custom-dropdown')) {
      this.openRowId = null;
    }
  }
  getHeader(field: string) {
    const f = this.filterFields.find((x) => x.field === field);
    return f ? f.header : '';
  }

  getFieldType(field: string) {
    const f = this.filterFields.find((x) => x.field === field);
    return f ? f.type : '';
  }

  getOptions(field: string) {
    const f = this.filterFields.find((x) => x.field === field);
    return f?.options || [];
  }
  activeFilterHeader: string | null = null;
  activeFilter: string | null = null;

toggleCheckbox(fieldName: string, event: any) {
  this.selectedFilters[fieldName] = event.target.checked;

  if (event.target.checked) {

    // reset operator
    this.selectedOperators[fieldName] = null;

    const col = this.filteredColumns.find(c => c.fieldName === fieldName);

    if (col?.dataType === 'BOOLEAN') {
      this.filterValues[fieldName] = null;
    } else {
      this.filterValues[fieldName] = '';
    }

  } else {
    delete this.filterValues[fieldName];
    delete this.selectedOperators[fieldName];
  }
}


  // toggleColumnPanel() {
  //   this.showColumnPanel = !this.showColumnPanel;
  // }

  applyColumnChanges() {
    console.log('Applying column changes...');

    // Copy tempColumns → columns
    this.columns = JSON.parse(JSON.stringify(this.tempColumns));

    /** Now your existing logic will work */
    this.columns.forEach((col) => {
      if (!col.visible) {
        delete this.selectedFilters[col.field];
        this.filterFields = this.filterFields.filter(
          (f) => f.field !== col.field
        );
        delete this.filters[col.field];
      } else if (col.filterable) {
        const exists = this.filterFields.some((f) => f.field === col.field);
        if (!exists) {
          this.filterFields.push({
            field: col.field,
            header: col.header,
            type: this.getFieldType(col.field),
          });
          this.selectedFilters[col.field] = true;
        }
      }
    });

    this.columns = [...this.columns];
    this.showColumnPanel = false;
  }

  // getFieldType(field: string): string {
  //   // Customize based on your actual field types

  //   // Example: Checkbox column if value is boolean
  //   if (
  //     field.toLowerCase().includes('is') ||
  //     field.toLowerCase() === 'isActive'
  //   ) {
  //     return 'checkboxList';
  //   }

  //   // Example: Date fields
  //   if (field.toLowerCase().includes('date')) {
  //     return 'date';
  //   }

  //   // Default: text input
  //   return 'text';
  // }

  getDefaultValueForField(field: string) {
    const f = this.filterFields.find((x) => x.field === field);
    if (!f) return '';

    switch (f.type) {
      case 'text':
        return '';
      case 'checkboxList':
        return [];
      case 'date':
        return null;
      default:
        return '';
    }
  }
  toggleCheckboxList(field: string, value: any) {
    if (!this.filters[field]) this.filters[field] = [];

    if (this.filters[field].includes(value)) {
      this.filters[field] = this.filters[field].filter((x: any) => x !== value);
    } else {
      this.filters[field].push(value);
    }
  }

  generateFilters() {
    if (!this.data || this.data.length === 0) return;
    console.log('in general filter');

    const sample = this.data[0];
    this.filterFields = [];
    console.log(
      'Generating filters with selectedFilters:',
      this.selectedFilters
    );
    for (const key of Object.keys(sample)) {
      // ✅ Skip fields not allowed for filtering
      const col = this.columns.find((c: any) => c.field === key);
      if (!col || col.filterable === false) continue;

      // ✅ Skip fields user didn't select
      if (!this.selectedFilters[key]) continue;

      // ✅ Skip ID field
      if (key === this.idField) continue;

      const value = sample[key];
      let type = 'text';

      if (typeof value === 'boolean') {
        type = 'checkboxList';
      } else if (this.isDate(value)) {
        type = 'date';
      }

      let options: any[] = [];
      if (type === 'checkboxList') {
        options = [...new Set(this.data.map((x: any) => x[key]))];
      }

      this.filterFields.push({
        field: key,
        header: this.formatHeader(key),
        type: type,
        options: options,
      });
    }
  }

  applyFilters() {

  const conditions: any[] = [];

  Object.keys(this.selectedFilters).forEach(field => {

    if (!this.selectedFilters[field]) return;

    const col = this.filteredColumns.find(c => c.fieldName === field);
    const operator = this.selectedOperators[field];
    let value = this.filterValues[field];

    if (!operator || value === null || value === '') return;

    // ✅ TYPE CONVERSION
    if (col?.dataType === 'INTEGER') {
      value = Number(value);
    }

    if (col?.dataType === 'BOOLEAN') {
      value = value === true || value === 'true';
    }

    conditions.push({
      field: field,
      operator: operator,
      value: value
    });
  });

  const payload = {
    page: 0,
    size: 10,
    rootGroup: {
      operator: 'AND',
      conditions: conditions,
      groups: []
    }
  };

  console.log('FINAL PAYLOAD', payload);

  // 🔥 API CALL
  if(this.routePage == 'department'){
 this.departmentService.filterDepartments(payload).subscribe(
  (res:any) => {

    // ✅ Bind rows to table
    this.data = res.data.content;

    // pagination (if needed)
    this.totalRecords = res.data.totalElements;
    this.currentPage = res.data.number + 1;
    this.pageSize = res.data.size;

    this.closeFilter();
  },
  err => console.error(err)
);
  }
  if(this.routePage == 'location'){
     this.locationService.filterLocation(payload).subscribe(
  (res:any) => {

    // ✅ Bind rows to table
    this.data = res.data.content;

    // pagination (if needed)
    this.totalRecords = res.data.totalElements;
    this.currentPage = res.data.number + 1;
    this.pageSize = res.data.size;

    this.closeFilter();
  },
  err => console.error(err)
);
  }

  if(this.routePage == 'designation'){
     this.designationService.filterDesignations(payload).subscribe(
  (res:any) => {

    // ✅ Bind rows to table
    this.data = res.data.content;

    // pagination (if needed)
    this.totalRecords = res.data.totalElements;
    this.currentPage = res.data.number + 1;
    this.pageSize = res.data.size;

    this.closeFilter();
  },
  err => console.error(err)
);
  }
}


  resetFilters() {

  // Clear filter UI states
    this.filters = {};
    this.selectedFilters = {};
  this.selectedOperators = {};
  this.filterValues = {};

  // ✅ Restore original data
  this.data = [...this.originalData];
this.updateVisiblePages()
  this.closeFilter();
  }


  isDate(value: any) {
    return !isNaN(Date.parse(value));
  }

  formatHeader(key: string) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase());
  }

  updateVisiblePages() {
    const pagesToShow = 5;
    const half = Math.floor(pagesToShow / 2);

    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + pagesToShow - 1);

    if (end - start < pagesToShow - 1) {
      start = Math.max(1, end - (pagesToShow - 1));
    }

    this.visiblePages = [];
    for (let i = start; i <= end; i++) {
      this.visiblePages.push(i);
    }
  }

  onPageSizeChanged(value: any) {
    this.pageSizeChange.emit(Number(value));
  }

  onPageClicked(page: number) {
    this.pageChange.emit(page);
  }

  openFilterPanel() {
    this.showFilter = true;
  }
  closeFilter() {
    this.showFilter = false;
  }

  openHeaderActionPanel(event: MouseEvent) {
    const rect = (event.target as HTMLElement).getBoundingClientRect();

    this.panelX = rect.left; // Horizontal position of icon
    this.panelY = rect.bottom + 8; // Just below the icon

    this.showHeaderActionPanel = true;
  }

  closeHeaderActionPanel() {
    this.showHeaderActionPanel = false;
  }
  tempColumns: any[] = [];
  toggleColumnPanel() {
    this.tempColumns = JSON.parse(JSON.stringify(this.columns)); // deep clone
    this.showColumnPanel = !this.showColumnPanel;
  }
  expandedRow: any = null;

  // Inside ReportTableComponent
  selectedRow: any = null;
  toggleRowDetails(row: any) {
    const isClosing = this.expandedRow === row;

    this.selectedRow = isClosing ? null : row;
    this.expandedRow = isClosing ? null : row;

    // 🔥 Emit ID to parent
    if (!isClosing) {
      this.rowExpand.emit(row[this.idField]);
    } else {
      this.rowExpand.emit(null);
    }
  }

  // Close modal via modal close button
  closeModal() {
    this.expandedRow = null;
    this.detailData = null;
    this.selectedRow = null;
  }
  // { key: string | number, value: any }

  formatKey(key: unknown): string {
    const str = String(key ?? '');

    return str.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());
  }

  isLink(value: unknown): boolean {
    return (
      typeof value === 'string' &&
      (value.startsWith('http') ||
        value.endsWith('.pdf') ||
        value.endsWith('.xlsx'))
    );
  }
  downloadPDF() {
    console.log('PDF Download Clicked');
    // your logic here
  }

  downloadExcel() {
    console.log('Excel Download Clicked');
    // your logic here
  }

  printDetails() {
    window.print(); // or custom logic
  }
  @Output() action = new EventEmitter<'pdf' | 'xlsx' | 'print'>();
  showMoreMenu = false;
  toggleMoreMenu() {
    this.showMoreMenu = !this.showMoreMenu;
  }
  onAction(type: 'pdf' | 'xlsx' | 'print') {
    this.action.emit(type);
    this.showMoreMenu = false;
  }

  initMasterField(col: any) {
  const field = col.fieldName;

  this.masterDropdownOpen[field] = false;
  this.masterSearchControls[field] = new FormControl('');
  this.masterData[field] = col.masterData || []; // API data
  this.filteredMasterData[field] = [...this.masterData[field]];

  this.masterSearchControls[field].valueChanges.subscribe((value:any) => {
    this.filteredMasterData[field] = this.masterData[field].filter((item: any) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
  });
}
toggleMasterDropdown(field: string) {
  Object.keys(this.masterDropdownOpen).forEach(k => this.masterDropdownOpen[k] = false);
  this.masterDropdownOpen[field] = !this.masterDropdownOpen[field];
}

selectMasterValue(field: string, item: any) {
  this.selectedMasterNames[field] = item.name;
  this.filterValues[field] = item.id; // backend ID
  this.masterDropdownOpen[field] = false;
}
addNewMasterValue(field: string) {
  Swal.fire({
    title: 'Add New',
    input: 'text',
    showCancelButton: true,
    confirmButtonText: 'Save'
  }).then((res:any) => {
    if (res.isConfirmed && res.value) {
      const newItem = { id: 0, name: res.value };

      this.masterData[field].push(newItem);
      this.filteredMasterData[field] = [...this.masterData[field]];
      this.selectedMasterNames[field] = res.value;
      this.filterValues[field] = newItem.id;
    }
  });
}


}
