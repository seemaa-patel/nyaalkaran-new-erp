import { TestBed } from '@angular/core/testing';

import { SupplieraddressService } from './supplieraddress.service';

describe('SupplieraddressService', () => {
  let service: SupplieraddressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SupplieraddressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
