export type TPaymentType = "cash" | "online" | null;

export interface IRoomUsage {
  startTime?: string;
  endTime?: string;
  roomPrice?: number; // optional, bəzi mocklarda var
  totalPrice?: number;
  discount?: number;
  paymentType?: TPaymentType;
}

export interface IRoom {
  id?: number;
  roomNumber?: string;
  number?: string;
  floor?: number;
  type?: string;
  status?: "available" | "occupied" | "cleaning" | "maintenance" | "reserved";
  lastUsage?: IRoomUsage;
}

export interface IReportFilters {
  period: "daily" | "weekly" | "monthly";
  startDate?: string;
  endDate?: string;
  paymentType?: "cash" | "online";
}

export interface IRoomsReport {
  totalRooms?: number;
  availableRooms?: number;
  occupiedRooms?: number;
  cleaningRooms?: number;
  maintenanceRooms?: number;
  reservedRooms?: number;
  totalRevenue?: number;
  mostUsedRoomType?: string;
  mostUsedRoomCount?: number;
  occupancyRate?: number;
  rooms: IRoom[];
}

export interface IOrderItem {
  name?: string;
  quantity?: number;
  price?: number;
}

export interface IOrder {
  orderNumber?: string;
  items?: IOrderItem[];
  totalPrice?: number;
}

export interface IExtra {
  title?: string;
  price?: number | string;
  isDamage?: boolean;
}

export interface ISalesReport {
  totalRevenue?: number;
  totalDiscounts?: number;
  orders: IOrder[];
  extras: IExtra[];
  rooms:IRoom[]
}
