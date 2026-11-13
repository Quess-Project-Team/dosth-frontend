
import type { User } from "./user.types";

// Customer account status
export type CustomerStatus = "ACTIVE" | "INACTIVE";

// Customer interface
export interface Customer extends User {
  phone?:string ;
  totalBookings?: number;
  status?: CustomerStatus;
  registrationDate?: string;
}
