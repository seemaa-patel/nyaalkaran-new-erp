import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import {
  NgbCollapseModule,
  NgbDropdownModule,
  NgbNavModule,
  NgbTooltipModule,
} from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { QuillModule } from 'ngx-quill';
import { MainreportTableComponent } from 'src/app/common/mainreport-table/mainreport-table.component';
import { ReportCardComponent } from 'src/app/common/report-card/report-card.component';
import { ReportTableComponent } from 'src/app/common/report-table/report-table.component';
import { DepartmentdeletemodalComponent } from './Delete component/departmentdeletemodal/departmentdeletemodal.component';
import { DesignationdeletemodalComponent } from './Delete component/designationdeletemodal/designationdeletemodal.component';
import { EmployeeAttendanceListComponent } from './Forms/employee-attendance-list/employee-attendance-list.component';
import { EmployeeListComponent } from './Forms/employee-list/employee-list.component';
import { EmployeeComponent } from './Forms/employee/employee.component';
import { ExitDetailFormComponent } from './Forms/exit-detail-form/exit-detail-form.component';
import { NomineeFormComponent } from './Forms/nominee-form/nominee-form.component';
import { PermissionFormComponent } from './Forms/permission-form/permission-form.component';
import { PermissionComponent } from './Forms/permission/permission.component';
import { TrainingFeedbackFormComponent } from './Forms/training-feedback-form/training-feedback-form.component';
import { TrainingFormComponent } from './Forms/training-form/training-form.component';
import { DepartmentComponent } from './Master/department/department.component';
import { DepartmentformComponent } from './Master/departmentform/departmentform.component';
import { DesignationFormComponent } from './master/designation-form/designation-form.component';
import { DesignationComponent } from './master/designation/designation.component';
import { LocationFormComponent } from './master/location-form/location-form.component';
import { LocationComponent } from './master/location/location.component';

const routes: Routes = [
  {
    path: 'department-list',
    component: DepartmentComponent,
  },
  {
    path: 'department-form',
    component: DepartmentformComponent,
  },
  {
    path: 'department-form/edit/:id',
    component: DepartmentformComponent,
  },
  {
    path: 'designation-list',
    component: DesignationComponent,
  },
  {
    path: 'designation-form',
    component: DesignationFormComponent,
  },
  {
    path: 'designation-form/edit/:id',
    component: DesignationFormComponent,
  },
  {
    path: 'location-list',
    component: LocationComponent,
  },

  {
    path: 'location-form',
    component: LocationFormComponent,
  },
  {
    path: 'location-form/edit/:id',
    component: LocationFormComponent,
  },
  {
    path: 'employee-form',
    component: EmployeeComponent,
  },
  {
    path: 'employee-form/edit/:id',
    component: EmployeeComponent,
  },
  {
    path: 'employee-list',
    component: EmployeeListComponent,
  },
  {
    path: 'employee-attendance-list',
    component: EmployeeAttendanceListComponent,
  },

  {
    path: 'nominee-form',
    component: NomineeFormComponent,
  },
  {
    path: 'nominee-form/edit/:id',
    component: NomineeFormComponent,
  },
  {
    path: 'training-form',
    component: TrainingFormComponent,
  },
  {
    path: 'training-form/edit/:id',
    component: TrainingFormComponent,
  },
  {
    path: 'training-feedback-form',
    component: TrainingFeedbackFormComponent,
  },
  {
    path: 'training-feedback-form/edit/:id',
    component: TrainingFeedbackFormComponent,
  },
  {
    path: 'exit-detail-form',
    component: ExitDetailFormComponent,
  },
  {
    path: 'exit-detail-form/edit/:id',
    component: ExitDetailFormComponent,
  },
  {
    path: 'permission-list',
    component: PermissionComponent,
  },
  {
    path: 'permission-form',
    component: PermissionFormComponent,
  },
  {
    path: 'permission-form/edit/:id',
    component: PermissionFormComponent,
  },
];

@NgModule({
  declarations: [
    DepartmentComponent,
    DesignationComponent,
    LocationComponent,
    EmployeeListComponent,
    EmployeeAttendanceListComponent,
    DepartmentdeletemodalComponent,
    DesignationdeletemodalComponent,
    DepartmentformComponent,
    DesignationFormComponent,
    LocationFormComponent,
    ReportCardComponent,
    ReportTableComponent,
    EmployeeComponent,
    MainreportTableComponent,
    NomineeFormComponent,
    TrainingFormComponent,
    TrainingFeedbackFormComponent,
    ExitDetailFormComponent,
    PermissionComponent,
    PermissionFormComponent,
  ],

  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    FullCalendarModule, // import the FullCalendar module! will make the FullCalendar component available
    PerfectScrollbarModule,
    NgbDropdownModule,
    NgbTooltipModule,
    NgbNavModule,
    NgbCollapseModule,
    NgSelectModule,
    ReactiveFormsModule,
    QuillModule.forRoot(), // ngx-quill
  ],
})
export class HrmsModule {}
