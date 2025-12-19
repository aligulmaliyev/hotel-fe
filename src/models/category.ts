import type { categorySchema } from "@/common/schemas/categorySchema";
import { Statuses } from "@/common/enums/Statuses";
import type z from "zod";

export interface ICategoryResponse {
  id: number;
  name: string;
  description: string;
  hotelId:number;
  status: keyof typeof Statuses;
}
export type ICategoryRequest = z.infer<typeof categorySchema>;
