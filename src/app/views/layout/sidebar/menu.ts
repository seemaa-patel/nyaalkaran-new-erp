import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  // {
  //   label: 'Main',
  //   isTitle: true,
  // },
  {
    label: 'Dashboard',
    icon: 'home',
    isTitle: false,
    link: '/dashboard',
  },

  // CRM Module
  {
    label: 'CRM',
    isTitle: true,
    appName: 'CRM',
    icon: 'fa fa-handshake text-info',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    icon: 'home',
    appName: 'CRM',
  },
  {
    label: 'CRM Forms',
    icon: 'user',
    appName: 'CRM',
    subItems: [
      {
        label: 'Booking List',
        link: '/crm/booking-list',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'CRM',
    subItems: [
      {
        label: 'Branch Address Master',
        link: '/crm/branchaddresslist',
      },
      {
        label: 'Cargo Status Master',
        link: '/crm/crmcargostatuslist',
      },
      {
        label: 'Currency Type Master',
        link: '/crm/currencytypelist',
      },
      {
        label: 'Customer Details Master',
        link: '/crm/customerdetailslist',
      },
      {
        label: 'Payment Terms Master',
        link: '/crm/paymenttermslist',
      },
      {
        label: 'Supplier Address Master',
        link: '/crm/supplieraddresslist',
      },
      {
        label: 'Terms Of Delivery Master',
        link: '/crm/termsofdeliverylist',
      },
    ],
  },

  // HRMS Module
  {
    label: 'HRMS',
    isTitle: true,
    appName: 'HRMS',
    icon: 'fa fa-user-tie text-warning',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'HRMS',
    icon: 'home',
  },
  {
    label: 'HR Forms',
    icon: 'user',
    appName: 'HRMS',
    subItems: [
      {
        label: 'Employee List',
        link: '/hrms/employee-list',
      },
      {
        label: 'Employees Attendance list',
        link: '/hrms/employee-attendance-list',
      },
      {
        label: 'Permission',
        link: '/hrms/permission-list',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'HRMS',
    subItems: [
      {
        label: 'Department Master',
        link: '/hrms/department-list',
      },
      {
        label: 'Designation Master',
        link: '/hrms/designation-list',
      },
      {
        label: 'Location Master',
        link: '/hrms/location-list',
      },
    ],
  },

  // Leave Management
  {
    label: 'Leave Management',
    isTitle: true,
    icon: 'fa fa-calendar-alt text-success',
  },
  {
    label: 'Leave List',
    isTitle: false,
    icon: 'calendar',
  },

  // production
  {
    label: 'PRODUCTION',
    isTitle: true,
    appName: 'PRODUCTION',
    icon: 'fa fa-industry text-info',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'PRODUCTION',
    icon: 'home',
  },
  {
    label: 'Production Forms',
    icon: 'user',
    appName: 'PRODUCTION',
    subItems: [
      {
        label: 'Breakdown Report',
        link: '/production/breakdownlist',
      },
      {
        label: 'Customer Order Report',
        link: '/production/productioncustomerorderlist',
      },
      {
        label: 'Dispatch Report',
        link: '/production/dispatchlist',
      },
      {
        label: 'Job Sheet Report',
        link: '/production/jobsheetlist',
      },
      {
        label: 'Maitenance Report',
        link: '/production/maintenanceformlist',
      },
      {
        label: 'Material Arrive Report',
        link: '/production/productionmaterialarrivelist',
      },
      {
        label: 'Product Stock Report',
        link: '/production/productstocklist',
      },
      {
        label: 'Production Report',
        link: '/production/productionlist',
      },
      {
        label: 'Raw Material Stock Report',
        link: '/production/rawmaterialstocklist',
      },
      {
        label: 'Stock Conversation Report',
        link: '/production/stockconvertionlist',
      },
      {
        label: 'Stock Return Report',
        link: '/production/stockreturnlist',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'PRODUCTION',
    subItems: [
      {
        label: 'Auto Bagging Master',
        link: '/production/auto-bagging-list',
      },
      {
        label: 'Bag Size Master',
        link: '/production/bag-size-list',
      },
      {
        label: 'Bag Type Master',
        link: '/production/bag-type-list',
      },
      {
        label: 'Conveyor Input Master',
        link: '/production/conveyor-input-list',
      },
      {
        label: 'Conveyor Output Master',
        link: '/production/conveyor-output-list',
      },
      {
        label: 'Feeder Master',
        link: '/production/feeder-list',
      },
      {
        label: 'Labour Master',
        link: '/production/labour-list',
      },
      {
        label: 'Lines Master',
        link: '/production/lines-list',
      },
      {
        label: 'Machine Master',
        link: '/production/machine-list',
      },
      {
        label: 'Machinery Master',
        link: '/production/machinery-list',
      },
      {
        label: 'Mill Master',
        link: '/production/mill-list',
      },
      {
        label: 'Pallet Option Master',
        link: '/production/pallet-option-list',
      },
      {
        label: 'Printing Matter Master',
        link: '/production/printing-matter-list',
      },
      {
        label: 'Product Master',
        link: '/production/product-list',
      },
      {
        label: 'Product Foam Master',
        link: '/production/product-foam-list',
      },
      {
        label: 'Shift Master',
        link: '/production/shift-list',
      },
      {
        label: 'SKU Master',
        link: '/production/sku-list',
      },
      {
        label: 'Supervisor Master',
        link: '/production/supervisor-list',
      },
      {
        label: 'Sylo Master',
        link: '/production/sylo-list',
      },
      {
        label: 'Utility Master',
        link: '/production/utility-list',
      },
      {
        label: 'Packing Type',
        link: '/production/packing-type-list',
      },
    ],
  },

  // QC Module

  {
    label: 'QC',
    isTitle: true,
    appName: 'QC',
    icon: 'fa fa-check-circle text-warning',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'QC',
    icon: 'home',
  },
  {
    label: 'QC Forms',
    icon: 'user',
    appName: 'QC',
    subItems: [
      {
        label: 'Customer Order Report',
        link: '/production/customer-order-report',
      },
      {
        label: 'Daily Production Test',
        link: '/production/daily-production-test',
      },
      {
        label: 'Material Order',
        link: '/production/material-order',
      },
      {
        label: 'Material Order Test',
        link: '/production/material-order-test',
      },
      {
        label: 'Test Result',
        link: '/production/test-result',
      },
      {
        label: 'Grade Standard Report',
        link: '/production/grade-standard-report',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'QC',
    subItems: [
      {
        label: 'Heap Detail Master',
        link: '/production/heap-detail-list',
      },
      {
        label: 'Grade Master',
        link: '/production/grade-list',
      },
      {
        label: 'Material Type Master',
        link: '/production/material-type-list',
      },
      {
        label: 'Method Master',
        link: '/production/method-list',
      },
      {
        label: 'Mixture Master',
        link: '/production/mixture-list',
      },
      {
        label: 'Parameter Master',
        link: '/production/parameter-list',
      },
      {
        label: 'Product Line Master',
        link: '/production/product-line-list',
      },
      {
        label: 'Product Name Master',
        link: '/production/product-name-list',
      },
      {
        label: 'Sequence Code Master',
        link: '/production/sequence-code-list',
      },
      {
        label: 'Sequence No Master',
        link: '/production/sequence-no-list',
      },
      {
        label: 'Shift Master',
        link: '/production/shift-list',
      },
      {
        label: 'Value Master',
        link: '/production/value-list',
      },
      {
        label: 'Standard Result Master',
        link: '/production/standard-result-list',
      },
      {
        label: 'Test By Master',
        link: '/production/test-by-list',
      },
      {
        label: 'Treated With Master',
        link: '/production/treated-with-list',
      },
      {
        label: 'Unit Master',
        link: '/production/unit-list',
      },
    ],
  },

  // MINES

  {
    label: 'MINES',
    isTitle: true,
    appName: 'MINES',
    icon: 'fa fa-mountain text-success',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'MINES',
    icon: 'home',
  },
  {
    label: 'MINES Forms',
    icon: 'user',
    appName: 'MINES',
    subItems: [
      {
        label: 'Activation Report',
        link: '/production/activation-report',
      },
      {
        label: 'Break Mining Report',
        link: '/production/break-mining-report',
      },
      {
        label: 'Customer Order Report',
        link: '/production/customer-order-report',
      },
      {
        label: 'Material Order Report',
        link: '/production/material-order-report',
      },
      {
        label: 'Mining Report',
        link: '/production/mining-report',
      },
      {
        label: 'Processing Report',
        link: '/production/processing-report',
      },
      {
        label: 'Sampling Report',
        link: '/production/sampling-report',
      },
      {
        label: 'Shifting Report',
        link: '/production/shifting-report',
      },
      {
        label: 'Stock Master Report',
        link: '/production/stock-master-report',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'MINES',
    subItems: [
      {
        label: 'Chemical Master',
        link: '/production/chemical-list',
      },
      {
        label: 'Equipment Master',
        link: '/production/equipment-list',
      },
      {
        label: 'Heap No Master',
        link: '/production/heap-no-list',
      },
      {
        label: 'Labour Emp Form Master',
        link: '/production/labour-emp-form-list',
      },
      {
        label: 'Loaded By Master',
        link: '/production/loaded-by-list',
      },
      {
        label: 'Loader Operator Master',
        link: '/production/loader-operator-list',
      },
      {
        label: 'Machinery Master',
        link: '/production/machinery-list',
      },
      {
        label: 'Mines Line Master',
        link: '/production/mines-line-list',
      },
      {
        label: 'Mines Location Master',
        link: '/production/mines-location-list',
      },
      {
        label: 'Mines Master',
        link: '/production/mines-list',
      },
      {
        label: 'Material Of Master',
        link: '/production/material-of-list',
      },
      {
        label: 'Materials Master',
        link: '/production/materials-list',
      },
      {
        label: 'Material Third Party Name ',
        link: '/production/material-third-party-name-list',
      },
      {
        label: 'Material Store Type Master',
        link: '/production/material-store-type-list',
      },
      {
        label: 'Mixture Master',
        link: '/production/mixture-list',
      },
      {
        label: 'Parameter Master',
        link: '/production/parameter-list',
      },
      {
        label: 'Pass Type Master',
        link: '/production/pass-type-list',
      },
      {
        label: 'Plot No Master',
        link: '/production/plot-no-list',
      },
      {
        label: 'QC Code Master',
        link: '/production/qc-code-list',
      },
      {
        label: 'Quarry Lease No Master',
        link: '/production/quarry-lease-no-list',
      },
      {
        label: 'Raw Material Type Master',
        link: '/production/raw-material-type-list',
      },
      {
        label: 'Raw Type Master',
        link: '/production/raw-type-list',
      },
      {
        label: 'Standard Master',
        link: '/production/standard-list',
      },
      {
        label: 'Transporter Master',
        link: '/production/transporter-list',
      },
      {
        label: 'Third Party Tipper Master',
        link: '/production/third-party-tipper-list',
      },
      {
        label: 'Third Party Vehicle Master',
        link: '/production/third-party-vehicle-list',
      },
      {
        label: 'Treated Material Type Master',
        link: '/production/treated-material-type-list',
      },
      {
        label: 'Treated With Master',
        link: '/production/treated-with-list',
      },
      {
        label: 'Type Of Material Master',
        link: '/production/type-of-material-list',
      },
      {
        label: 'Third Party Heap No Master',
        link: '/production/third-party-heap-no-list',
      },
      {
        label: 'Third Party Heap Location',
        link: '/production/third-party-heap-location-list',
      },
    ],
  },

  // Compliance Module

  {
    label: 'COMPLIANCE',
    isTitle: true,
    appName: 'COMPLIANCE',
    icon: 'fa fa-balance-scale text-info',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'COMPLIANCE',
    icon: 'home',
  },
  {
    label: 'Master Of ACT',
    icon: 'user',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Internal Master Of ACT',
        link: '/compliance/internal-masterOfAct-list',
      },
      {
        label: 'Statutory Master Of ACT',
        link: '/compliance/statutory-masterOfAct-list',
      },
    ],
  },
  {
    label: 'Internal Field Master',
    icon: 'user',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Internal Compliance Name',
        link: '/compliance/internal-compliance-name-list',
      },
      {
        label: 'Internal Item Name',
        link: '/compliance/internal-item-name-list',
      },
      {
        label: 'Internal Sub Item Name',
        link: '/compliance/internal-sub-item-name-list',
      },
    ],
  },
  {
    label: 'Internal Compliance',
    icon: 'user',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Completed Internal Compliance',
        link: '/compliance/completed-internal-compliance',
      },
      {
        label: 'Peding Internal Compliance',
        link: '/compliance/pending-internal-compliance',
      },
    ],
  },
  {
    label: 'Statutory Field Master',
    icon: 'user',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Statutory Name of ACT',
        link: '/compliance/statutory-nameofAct-list',
      },
      {
        label: 'Statutory Item Name',
        link: '/compliance/statutory-item-name-list',
      },
      {
        label: 'statutory',
        link: '/compliance/statutory-list',
      },
      {
        label: 'Statutory Sub Item Name',
        link: '/compliance/statutory-sub-item-name-list',
      },
    ],
  },
  {
    label: 'Statutory & Legal Compliace',
    icon: 'user',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Completed Statutory & Legal',
        link: '/compliance/completed-statutory-legal',
      },
      {
        label: 'Pending Statutory & Legal',
        link: '/compliance/pending-statutory-legal',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'COMPLIANCE',
    subItems: [
      {
        label: 'Master Department',
        link: '/compliance/department-list',
      },
      {
        label: 'Master Location',
        link: '/compliance/location-list',
      },
      {
        label: 'Master Reminder Days',
        link: '/compliance/reminder-days-list',
      },
    ],
  },

  // STORE Module

  {
    label: 'STORE',
    isTitle: true,
    appName: 'STORE',
    icon: 'fa fa-warehouse text-warning',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'STORE',
    icon: 'home',
  },
  {
    label: 'Store Forms',
    icon: 'user',
    appName: 'STORE',
    subItems: [
      {
        label: 'Stock Form',
        link: '/store/stock-form',
      },
      {
        label: 'Store Inward',
        link: '/store/store-inward',
      },
      {
        label: 'Store Outward',
        link: '/store/store-outward',
      },
      {
        label: 'Store Return',
        link: '/store/store-return',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'STORE',
    subItems: [
      {
        label: 'Department Master',
        link: '/store/department-list',
      },
      {
        label: 'Item Code',
        link: '/store/item-code-list',
      },
      {
        label: 'Item Make',
        link: '/store/item-make-list',
      },
      {
        label: 'Item Name',
        link: '/store/item-name-list',
      },
      {
        label: 'Item Section',
        link: '/store/item-section-list',
      },
      {
        label: 'Item Size',
        link: '/store/item-size-list',
      },
      {
        label: 'Item Type',
        link: '/store/item-type-list',
      },
      {
        label: 'Item Unit',
        link: '/store/item-unit-list',
      },
      {
        label: 'Machinery Master',
        link: '/store/machinery-list',
      },
      {
        label: 'Measurement Unit',
        link: '/store/measurement-unit-list',
      },
      {
        label: 'Vendor Name',
        link: '/store/vendor-name-list',
      },
    ],
  },

  // R&d Module

  {
    label: 'R&D',
    isTitle: true,
    appName: 'RND',
    icon: 'fa fa-flask text-success',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'RND',
    icon: 'home',
  },
  {
    label: 'R&D Forms',
    icon: 'user',
    appName: 'RND',
    subItems: [
      {
        label: 'Benite R&D Report',
        link: '/rnd/benite-rd-report',
      },
      {
        label: 'R&D Report',
        link: '/rnd/rd-report',
      },
      {
        label: 'Retest Report',
        link: '/rnd/retest-report',
      },
      {
        label: 'Sampling Report',
        link: '/rnd/sampling-report',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'RND',
    subItems: [
      {
        label: 'Chemical',
        link: '/rnd/chemical-list',
      },
      {
        label: 'Mine',
        link: '/rnd/mine-list',
      },
      {
        label: 'Mixture',
        link: '/rnd/mixture-list',
      },
      {
        label: 'Parameter',
        link: '/rnd/parameter-list',
      },
      {
        label: 'Plot Number',
        link: '/rnd/plot-number-list',
      },
      {
        label: 'Standard',
        link: '/rnd/standard-list',
      },
      {
        label: 'Treated With',
        link: '/rnd/treated-with-list',
      },
      {
        label: 'Unit',
        link: '/rnd/unit-list',
      },
    ],
  },

  // Loginstic Module

  {
    label: 'LOGISTIC',
    isTitle: true,
    appName: 'LOGISTIC',
    icon: 'fa fa-truck text-info',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'LOGISTIC',
    icon: 'home',
  },
  {
    label: 'Logistic Forms',
    icon: 'user',
    appName: 'LOGISTIC',
    subItems: [
      {
        label: 'Booking Order Report',
        link: '/logistic/booking-order-report',
      },
      {
        label: 'Sales Dispatch Report',
        link: '/logistic/sales-dispatch-report',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'LOGISTIC',
    subItems: [
      {
        label: 'Bag Net Weight Master',
        link: '/logistic/bag-net-weight-list',
      },
      {
        label: 'Bag Tare Weight Master',
        link: '/logistic/bag-tare-weight-list',
      },
      {
        label: 'Driver Master',
        link: '/logistic/driver-list',
      },
      {
        label: 'Vehicle Master',
        link: '/logistic/vehicle-list',
      },
    ],
  },

  // Task Module

  {
    label: 'TASK',
    isTitle: true,
    appName: 'TASK',
    icon: 'fa fa-tasks text-warning',
  },
  {
    label: 'Dashboard',
    isTitle: false,
    appName: 'TASK',
    icon: 'home',
  },
  {
    label: 'TASK Forms',
    icon: 'user',
    appName: 'TASK',
    subItems: [
      {
        label: 'Internal Compliance Task List',
        link: '/task/internal-compliance-task-list',
      },
      {
        label: 'Statutory Compliance Task List',
        link: '/task/statutory-compliance-task-list',
      },
      {
        label: 'Individual Task List',
        link: '/task/individual-task-list',
      },
    ],
  },
  {
    label: 'Master List',
    icon: 'book',
    appName: 'TASK',
    subItems: [
      {
        label: 'Task List Master',
        link: '/task/task-list-master',
      },
      {
        label: 'Task Name Master',
        link: '/task/task-name-master',
      },
      {
        label: 'Individual Task List Master',
        link: '/task/individual-task-list-master',
      },
      {
        label: 'Individual Task Name Master',
        link: '/task/individual-task-name-master',
      },
    ],
  },

  // IT SUPPORT Module

  {
    label: 'IT SUPPORT',
    isTitle: true,
    appName: 'IT',
    icon: 'fa fa-headset text-success',
  },
  {
    label: 'IT Support Ticket',
    isTitle: false,
    appName: 'IT',
    icon: 'phone',
  },

  // Attendance Kiosk

  {
    label: 'ATTENDANCE',
    isTitle: true,
    icon: 'fa fa-user-check text-info',
  },
  {
    label: 'Kiosk',
    isTitle: false,
    icon: 'calendar',
  },

  // {
  //   label: 'Components',
  //   isTitle: true,
  // },
  // {
  //   label: 'UI Kit',
  //   icon: 'feather',
  //   subItems: [
  //     {
  //       label: 'Accordion',
  //       link: '/ui-components/accordion',
  //     },
  //     {
  //       label: 'Alerts',
  //       link: '/ui-components/alerts',
  //     },
  //     {
  //       label: 'Badges',
  //       link: '/ui-components/badges',
  //     },
  //     {
  //       label: 'Breadcrumbs',
  //       link: '/ui-components/breadcrumbs',
  //     },
  //     {
  //       label: 'Buttons',
  //       link: '/ui-components/buttons',
  //     },
  //     {
  //       label: 'Button group',
  //       link: '/ui-components/button-group',
  //     },
  //     {
  //       label: 'Cards',
  //       link: '/ui-components/cards',
  //     },
  //     {
  //       label: 'Carousel',
  //       link: '/ui-components/carousel',
  //     },
  //     {
  //       label: 'Collapse',
  //       link: '/ui-components/collapse',
  //     },
  //     {
  //       label: 'Datepicker',
  //       link: '/ui-components/datepicker',
  //     },
  //     {
  //       label: 'Dropdowns',
  //       link: '/ui-components/dropdowns',
  //     },
  //     {
  //       label: 'List group',
  //       link: '/ui-components/list-group',
  //     },
  //     {
  //       label: 'Media object',
  //       link: '/ui-components/media-object',
  //     },
  //     {
  //       label: 'Modal',
  //       link: '/ui-components/modal',
  //     },
  //     {
  //       label: 'Navs',
  //       link: '/ui-components/navs',
  //     },
  //     {
  //       label: 'Navbar',
  //       link: '/ui-components/navbar',
  //     },
  //     {
  //       label: 'Pagination',
  //       link: '/ui-components/pagination',
  //     },
  //     {
  //       label: 'Popovers',
  //       link: '/ui-components/popovers',
  //     },
  //     {
  //       label: 'Progress',
  //       link: '/ui-components/progress',
  //     },
  //     {
  //       label: 'Rating',
  //       link: '/ui-components/rating',
  //     },
  //     {
  //       label: 'Scrollbar',
  //       link: '/ui-components/scrollbar',
  //     },
  //     {
  //       label: 'Spinners',
  //       link: '/ui-components/spinners',
  //     },
  //     {
  //       label: 'Timepicker',
  //       link: '/ui-components/timepicker',
  //     },
  //     {
  //       label: 'Tooltips',
  //       link: '/ui-components/tooltips',
  //     },
  //     {
  //       label: 'Typeadhed',
  //       link: '/ui-components/typeahead',
  //     },
  //   ],
  // },
  // {
  //   label: 'Advanced UI',
  //   icon: 'anchor',
  //   subItems: [
  //     {
  //       label: 'Cropper',
  //       link: '/advanced-ui/cropper',
  //     },
  //     {
  //       label: 'Owl carousel',
  //       link: '/advanced-ui/owl-carousel',
  //     },
  //     {
  //       label: 'SortableJs',
  //       link: '/advanced-ui/sortablejs',
  //     },
  //     {
  //       label: 'Sweet alert',
  //       link: '/advanced-ui/sweet-alert',
  //     },
  //   ],
  // },
  // {
  //   label: 'Forms',
  //   icon: 'file-text',
  //   subItems: [
  //     {
  //       label: 'Basic elements',
  //       link: '/form-elements/basic-elements',
  //     },
  //     {
  //       label: 'Advanced elements',
  //       subItems: [
  //         {
  //           label: 'Form validation',
  //           link: '/advanced-form-elements/form-validation',
  //         },
  //         {
  //           label: 'Input mask',
  //           link: '/advanced-form-elements/input-mask',
  //         },
  //         {
  //           label: 'Ng-select',
  //           link: '/advanced-form-elements/ng-select',
  //         },
  //         {
  //           label: 'Ngx-chips',
  //           link: '/advanced-form-elements/ngx-chips',
  //         },
  //         {
  //           label: 'Ngx-color-picker',
  //           link: '/advanced-form-elements/ngx-color-picker',
  //         },
  //         {
  //           label: 'Ngx-dropzone',
  //           link: '/advanced-form-elements/ngx-dropzone-wrapper',
  //         },
  //       ],
  //     },
  //     {
  //       label: 'Editors',
  //       link: '/form-elements/editors',
  //     },
  //     {
  //       label: 'Wizard',
  //       link: '/form-elements/wizard',
  //     },
  //   ],
  // },
  // {
  //   label: 'Charts & graphs',
  //   icon: 'pie-chart',
  //   subItems: [
  //     {
  //       label: 'ApexCharts',
  //       link: '/charts-graphs/apexcharts',
  //     },
  //     {
  //       label: 'ChartJs',
  //       link: '/charts-graphs/chartjs',
  //     },
  //   ],
  // },
  // {
  //   label: 'Tables',
  //   icon: 'layout',
  //   subItems: [
  //     {
  //       label: 'Basic tables',
  //       link: '/tables/basic-table',
  //     },
  //     {
  //       label: 'Data table',
  //       link: '/tables/data-table',
  //     },
  //     {
  //       label: 'Ngx-datatable',
  //       link: '/tables/ngx-datatable',
  //     },
  //   ],
  // },
  {
    label: 'Icons',
    icon: 'smile',
    subItems: [
      {
        label: 'Feather icons',
        link: '/icons/feather-icons',
      },
      {
        label: 'Mdi icons',
        link: '/icons/mdi-icons',
      },
    ],
  },
  // {
  //   label: 'Pages',
  //   isTitle: true,
  // },
  // {
  //   label: 'Special pages',
  //   icon: 'book',
  //   subItems: [
  //     {
  //       label: 'Blank page',
  //       link: '/general/blank-page',
  //     },
  //     {
  //       label: 'Faq',
  //       link: '/general/faq',
  //     },
  //     {
  //       label: 'Invoice',
  //       link: '/general/invoice',
  //     },
  //     {
  //       label: 'Profile',
  //       link: '/general/profile',
  //     },
  //     {
  //       label: 'Pricing',
  //       link: '/general/pricing',
  //     },
  //     {
  //       label: 'Timeline',
  //       link: '/general/timeline',
  //     },
  //   ],
  // },
  // {
  //   label: 'Authentication',
  //   icon: 'unlock',
  //   subItems: [
  //     {
  //       label: 'Login',
  //       link: '/auth/login',
  //     },
  //     {
  //       label: 'Register',
  //       link: '/auth/register',
  //     },
  //   ],
  // },
  // {
  //   label: 'Error',
  //   icon: 'cloud-off',
  //   subItems: [
  //     {
  //       label: '404',
  //       link: '/error/404',
  //     },
  //     {
  //       label: '500',
  //       link: '/error/500',
  //     },
  //   ],
  // },
];
