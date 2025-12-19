import type { OrderStatus } from "@/common/enums/OrderStatus";

export type ISpicy = "spicy" | "non-spicy";

export interface IOrderResponse {
  id: number;
  orderNumber: string;
  waiterName: string;
  status: OrderStatus;
  totalPrice: number;
  roomNumber: number;
  items: IOrderItem[];
  createdAt: Date;
}

export interface IOrderItem {
  id: number;
  productId: number;
  quantity: number;
  name: string;
  note?: string;
  size?: string;
  spicy?: string;
  totalPrice?: number;
  addons?: string[];
}

export interface ISingleOrderItem {
  id: number;
  productId: number;
  quantity: number;
  name: string;
  price: number;
  totalPrice: number;
  addons: string[];
  note: string;
  spicy: ISpicy;
  size: string;
}

export interface ISingleOrderResponse {
  name: string;
  id: number;
  orderNumber: string;
  waiterName: string;
  waiterId: number;
  status: OrderStatus;
  totalPrice: number;
  roomNumber: number;
  items: ISingleOrderItem[];
  createdAt: Date;
}
