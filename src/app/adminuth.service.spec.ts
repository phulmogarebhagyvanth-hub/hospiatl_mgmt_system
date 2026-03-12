import { TestBed } from '@angular/core/testing';

import { AdminuthService } from './adminuth.service';

describe('AdminuthService', () => {
  let service: AdminuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
