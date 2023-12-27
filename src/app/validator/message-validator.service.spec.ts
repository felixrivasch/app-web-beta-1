import { TestBed } from '@angular/core/testing';

import { MessageValidatorService } from './message-validator.service';

describe('MessageValidatorService', () => {
  let service: MessageValidatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageValidatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
