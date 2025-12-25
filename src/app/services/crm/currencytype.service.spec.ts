import { TestBed } from '@angular/core/testing';

import { CurrencytypeService } from './currencytype.service';

describe('CurrencytypeService', () => {
  let service: CurrencytypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencytypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
