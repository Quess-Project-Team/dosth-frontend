

export type BookingStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Completed";

export interface Booking {
  id: string;
  customerName: string;
  helperName: string;
  service: string;
  bookingDate: string;
  bookingTime: string;
  amount: number;
  status: BookingStatus;
  customerPhone: string;
  helperPhone: string;
  address: string;
  paymentStatus: "Paid" | "Pending" | "Refunded";
}
