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
import { BranchAddressComponent } from './Master/branch-address/branch-address.component';
import { CargoStatusComponent } from './Master/cargo-status/cargo-status.component';
import { CurrencyTypeComponent } from './Master/currency-type/currency-type.component';
import { CustomerDetailsComponent } from './Master/customer-details/customer-details.component';
import { PaymentTermsComponent } from './Master/payment-terms/payment-terms.component';
import { SupplierAddressComponent } from './Master/supplier-address/supplier-address.component';
import { TermsOfDeliveryComponent } from './Master/terms-of-delivery/terms-of-delivery.component';

const routes: Routes = [
  {
    path: 'branchaddresslist',
    component: BranchAddressComponent,
  },
  {
    path: 'crmcargostatuslist',
    component: CargoStatusComponent,
  },
  {
    path: 'currencytypelist',
    component: CurrencyTypeComponent,
  },
  {
    path: 'customerdetailslist',
    component: CustomerDetailsComponent,
  },
  {
    path: 'paymenttermslist',
    component: PaymentTermsComponent,
  },
  {
    path: 'supplieraddresslist',
    component: SupplierAddressComponent,
  },
  {
    path: 'termsofdeliverylist',
    component: TermsOfDeliveryComponent,
  },
];

@NgModule({
  declarations: [
    BranchAddressComponent,
    CargoStatusComponent,
    CurrencyTypeComponent,
    CustomerDetailsComponent,
    PaymentTermsComponent,
    SupplierAddressComponent,
    TermsOfDeliveryComponent
  ],
  imports: [
        CommonModule,
            RouterModule.forChild(routes),
            FormsModule,
            ReactiveFormsModule,
            FullCalendarModule, // import the FullCalendar module! will make the FullCalendar component available
            PerfectScrollbarModule,
            NgbDropdownModule,
            NgbTooltipModule,
            NgbNavModule,
            NgbCollapseModule,
            NgSelectModule,
            QuillModule.forRoot(), // ngx-quill
  ]
})
export class CrmModule { }
