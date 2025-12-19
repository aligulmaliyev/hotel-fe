import type { roomSchema } from "@/common/schemas/roomSchema";
import type { availabilityOptions } from "@/constants/room";
import type z from "zod";

export interface ISingleRoomResponse {
  id: number;
  number: string;
  type: string;
  floor: number;
  availability: AvailabilityKey;
  price: number;
  maxGuests: number;
  size: number;
  description?: string;
  amenities: string[];
  qrCode?: string;
  assignedWaiter?: string;
  lastCleaned?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IRoomListResponse {
  id: number;
  number: string;
  type: string;
  floor: number;
  availability: AvailabilityKey;
  price: number;
  maxGuests: number;
  waiterName:string
}

export type IRoomRequest = z.input<typeof roomSchema>;

export type AvailabilityKey = (typeof availabilityOptions)[number]["value"];

export interface IAvailabilityOption {
  value: AvailabilityKey;
  label: string;
}
