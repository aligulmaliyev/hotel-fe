export interface IBookingConfig {
  bookingPropertyId: string;
  reservationsUrl: string;
  partnerId?: string | null;
  username?: string | null;
  password?: string | null;
  apiToken?: string | null;
  enabled?: boolean;
}
export interface IReservation {
  reservationId: string;
  hotelId: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  status: string;
  totalPrice: number;
  currency: string;
}

export type IUpsertBookingConfigRequest = IBookingConfig;