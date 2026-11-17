// export type { CustomerProfilesRow as Customer } from './database.types'
export interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  registrationDate: string;
  status: "ACTIVE" | "BLOCKED";
}

export interface Booking {
  bookingId: number;
  serviceName: string;
  bookingDate: string;
  amount: number;
  status: string;
}

export interface CustomerResponse {
  content: Customer[];
  totalElements: number;
  totalPages: number;
  number: number;
}
