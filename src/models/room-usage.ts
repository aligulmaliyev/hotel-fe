import type { RoomUsageType } from "@/common/enums/RoomUsageType";
import type { IOrderResponse } from "./order";
import type { IRoomUsageExtra } from "./room-usage-extra";
import type { PaymentType } from "@/common/enums/PaymentType";
import type { ICustomerListResponse } from "./customer";

export interface IRoomShort {
  id: number;
  number: number;
  floor: number;
  availability:
    | "available"
    | "occupied"
    | "reserved"
    | "cleaning"
    | "maintenance";
  price: number;
  type?: string; // otağın tipi (Standard, Deluxe və s.), backend ResponseDto ilə uyğunlaşdır
  maxGuests?: number; // optional
  size?: number; // optional
  description?: string;
  source?: string; // booking source
}

export interface IRoomUsageResponse {
  id: number;
  room: IRoomShort;
  roomId: number;
  customer?: ICustomerListResponse;
  startTime: string;
  endTime?: string | null;
  roomPrice: number;
  discount: number;
  totalPrice: number;
  isReservation: boolean;
  isClosed: boolean;
  createdAt: string;

  paymentType: PaymentType;
  paidAt: string;
  usageType: RoomUsageType; // <-- Bu var
  duration: number;
  durationType: RoomUsageType; // <-- Bu var
  source: string;
  additionalDiscount:number
}

export interface CheckoutRoomDto {
  paymentType: PaymentType;
  additionalDiscount:number
}

export interface IRoomUsageRequest {
  roomId: number;
  usageType: RoomUsageType; // DTO ilə uyğun
  startTime: string;
  endTime?: string | null; // Optional
  roomPrice: number;
  discount?: number;
  firstName?: string;
  lastName?: string;
  finCode?: string;
  phone?: string;
}
export interface IHotelResponse {
  id: number;
  name: string;
  legalName: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  status: string;
  createdAt: string;
  isOrderable: boolean;
}

export interface IReceiptResponse {
  hotel: IHotelResponse;
  roomUsage: IRoomUsageResponse;
  orders: IOrderResponse[];
  extras: IRoomUsageExtra[];
}
