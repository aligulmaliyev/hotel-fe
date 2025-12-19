/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type {
  IProductListResponse,
  IProductRequest,
  ISingleProductResponse,
} from "@/models/product";
import { toast } from "sonner";
import { create } from "zustand";

type TProductStore = {
  products: IProductListResponse[];
  product: ISingleProductResponse | null;
  loading: boolean;
  error: string | null;
  createProduct: (product: IProductRequest | FormData) => Promise<boolean>;
  fetchProducts: () => Promise<void>;
  fetchProductById: (
    productId: number
  ) => Promise<ISingleProductResponse | null>;
  updateProduct: (
    productId: number,
    updatedData: IProductRequest | FormData
  ) => Promise<boolean>;
  deleteProduct: (productId: number) => Promise<boolean>;
};

export const useProductsStore = create<TProductStore>()((set) => ({
  products: [],
  product: null,
  loading: false,
  error: null,
  createProduct: async (product) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.products.create, product);
      if (response.status === 201) {
        toast.success("Yemək uğurla yaradıldı!");
        return true;
      } else {
        toast.error("Yemək yaradılmadı: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error creating product:", error);
      toast.error("Yemək yaradılmadı: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  fetchProducts: async () => {
    const user = JSON.parse(localStorage.getItem("user")!);
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.products.getAll(user.hotelId));
      set({ products: response.data });
    } catch (error: any) {
      console.error("Error fetching products:", error);
      toast.error("Yemək siyahısı alınmadı: " + error.message);
    } finally {
      set({ loading: false });
    }
  },
  fetchProductById: async (productId: number) => {
    const user = JSON.parse(localStorage.getItem("user")!);

    try {
      set({ loading: true, error: null });
      const response = await api.get(
        endpoints.products.getById(productId, user.hotelId)
      );
      set({ product: response.data });
      return response.data;
    } catch (error: any) {
      console.error("Error fetching product by ID:", error);
      toast.error("Yemək məlumatları alınmadı: " + error.message);
      return null;
    } finally {
      set({ loading: false });
    }
  },
  updateProduct: async (productId: number, updatedData) => {
    try {
      set({ loading: true, error: null });
      const response = await api.put(
        endpoints.products.update(productId),
        updatedData
      );
      if (response.status === 200) {
        toast.success("Yemək məlumatları uğurla yeniləndi!");
        return true;
      } else {
        toast.error("Yemək məlumatları yenilənmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error updating product:", error);
      toast.error("Yemək məlumatları yenilənmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  deleteProduct: async (productId) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(endpoints.products.delete(productId));
      if (response.status === 200) {
        await useProductsStore.getState().fetchProducts();
        toast.success("Yemək uğurla silindi!");
        return true;
      } else {
        toast.error("Yemək silinmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error deleting product:", error);
      toast.error("Yemək silinmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
