import { TestBed } from '@angular/core/testing';

import { TermsofdeliveryService } from './termsofdelivery.service';

describe('TermsofdeliveryService', () => {
  let service: TermsofdeliveryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TermsofdeliveryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
