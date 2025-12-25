import { TestBed } from '@angular/core/testing';

import { CrmcargostatusService } from './crmcargostatus.service';

describe('CrmcargostatusService', () => {
  let service: CrmcargostatusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrmcargostatusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
