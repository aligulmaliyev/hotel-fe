import { Statuses } from "@/common/enums/Statuses";
import type {
  AVAILABILITY_OPTIONS,
  SIZE_OPTIONS,
  TEMPERATURE_OPTIONS,
} from "@/constants/product";
import type { productSchema, sizeSchema } from "@/common/schemas/productSchema";
import type z from "zod";

export interface IProductListResponse {
  id: number;
  name: string;
  description: string;
  price: number;
  status: keyof typeof Statuses;
  availability: AvailabilityType;
  stock: number;
  categoryName: string;
}

export interface IAddon {
  id?:number;
  name: string;
  price: number;
}

export interface ISingleProductResponse extends IProductListResponse {
  size: SizeType;
  weight: string;
  preparationTime: string;
  calories: string;
  temperature: TemperatureType;

  isSpicy: boolean;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isChefRecommendation: boolean;
  isNewItem: boolean;
  isPopular: boolean;
  ingredients: string[];
  addons: IAddon[];
  categoryId: number;
  imageUrl:string
}

export type ISize = z.input<typeof sizeSchema>;
export type IProductRequest = z.input<typeof productSchema>;
export type TemperatureType = typeof TEMPERATURE_OPTIONS[number]["value"];
export type SizeType = typeof SIZE_OPTIONS[number]["value"];
export type AvailabilityType = typeof AVAILABILITY_OPTIONS[number]["value"];