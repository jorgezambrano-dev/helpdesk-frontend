import { TestBed } from '@angular/core/testing';

import { Ticket, TicketService } from './ticket.service';

describe('Ticket', () => {
  let service: TicketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
