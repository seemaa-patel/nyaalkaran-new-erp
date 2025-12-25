import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-report-card',
  templateUrl: './report-card.component.html',
  styleUrls: ['./report-card.component.scss'],
})
export class ReportCardComponent implements OnInit {
  @Input() title: string = '';
  @Input() selectedIds: any[] = [];

  // Enable or disable buttons
  @Input() showDelete: boolean = true;
  @Input() showExport: boolean = true;
  @Input() showPdf: boolean = true;
  @Input() showAdd: boolean = true;
  @Output() openFilter = new EventEmitter<void>();

  // Output events
  @Output() delete = new EventEmitter<any[]>();
  @Output() exportExcel = new EventEmitter<any[]>();
  @Output() exportPdf = new EventEmitter<any[]>();
  @Output() add = new EventEmitter<void>();

  constructor(private router: Router) {}
  path: any;
  ngOnInit(): void {
    this.path = this.router.url
      .split('/')
      .filter((x) => x)
      .join('/');
  }
}
