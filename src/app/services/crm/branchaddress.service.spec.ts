import { TestBed } from '@angular/core/testing';

import { BranchaddressService } from './branchaddress.service';

describe('BranchaddressService', () => {
  let service: BranchaddressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BranchaddressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
