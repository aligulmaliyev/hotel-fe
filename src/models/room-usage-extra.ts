export interface IRoomUsageExtra {
  id: number;
  title: string;
  description?: string;
  price: number;
  isDamage: boolean;
  createdAt: string;
}

/* ---------- REQUEST ---------- */

export interface ICreateRoomUsageExtra {
  title: string;
  description?: string;
  price: number;
  isDamage?: boolean;
}

export interface ICreateRoomUsageExtrasRequest {
  extras: ICreateRoomUsageExtra[];
}
