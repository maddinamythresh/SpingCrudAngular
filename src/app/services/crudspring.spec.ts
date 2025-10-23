import { TestBed } from '@angular/core/testing';

import { Crudspring } from './crudspring';

describe('Crudspring', () => {
  let service: Crudspring;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Crudspring);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
