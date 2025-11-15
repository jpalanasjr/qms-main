export type ServiceType = 'teller' | 'loans' | 'customer-service';

export interface QueueTicket {
  id: string;
  ticketNumber: string;
  serviceType: ServiceType;
  timestamp: Date;
  status: 'waiting' | 'serving' | 'completed';
  counter?: number;
}

export interface Counter {
  id: number;
  serviceType: ServiceType;
  currentTicket: QueueTicket | null;
  status: 'active' | 'inactive';
}
