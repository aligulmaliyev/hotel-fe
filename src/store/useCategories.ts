/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type { ICategoryRequest, ICategoryResponse } from "@/models/category";
import { toast } from "sonner";
import { create } from "zustand";

type TCategoryStore = {
  categories: ICategoryResponse[];
  loading: boolean;
  error: string | null;
  createCategory: (category: ICategoryRequest) => Promise<boolean>;
  fetchCategories: () => Promise<void>;
  fetchCategoryById: (categoryId: number) => Promise<ICategoryResponse | null>;
  updateCategory: (
    categoryId: number,
    updatedData: ICategoryRequest
  ) => Promise<boolean>;
  deleteCategory: (categoryId: number) => Promise<boolean>;
};

export const useCategoriesStore = create<TCategoryStore>()((set) => ({
  categories: [],
  loading: false,
  error: null,
  createCategory: async (category) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.categories.create, category);
      if (response.status === 201) {
        await useCategoriesStore.getState().fetchCategories();
        toast.success("Kategorya uğurla yaradıldı!");
        return true;
      } else {
        toast.error("Kategorya yaradılmadı: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error creating category:", error);
      toast.error("Kategorya yaradılmadı: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  fetchCategories: async () => {
      const user = JSON.parse(localStorage.getItem("user")!);
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.categories.getAll(user.hotelId));
      set({ categories: response.data });
    } catch (error: any) {
      console.error("Error fetching categories:", error);
      toast.error("Kategorya siyahısı alınmadı: " + error.message);
    } finally {
      set({ loading: false });
    }
  },
  fetchCategoryById: async (categoryId: number) => {
      const user = JSON.parse(localStorage.getItem("user")!);
    try {
      set({ loading: true, error: null });
      const response = await api.get(
        endpoints.categories.getById(categoryId,user.hotelId)
      );
      return response.data;
    } catch (error: any) {
      console.error("Error fetching category by ID:", error);
      toast.error("Kategorya məlumatları alınmadı: " + error.message);
      return null;
    } finally {
      set({ loading: false });
    }
  },
  updateCategory: async (categoryId: number, updatedData) => {
    try {
      set({ loading: true, error: null });
      const response = await api.put(
        endpoints.categories.update(categoryId),
        updatedData
      );
      if (response.status === 200) {
        await useCategoriesStore
          .getState()
          .fetchCategories();
        toast.success("Kategorya məlumatları uğurla yeniləndi!");
        return true;
      } else {
        toast.error("Kategorya məlumatları yenilənmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error updating category:", error);
      toast.error("Kategorya məlumatları yenilənmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  deleteCategory: async (categoryId, ) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(
        endpoints.categories.delete(categoryId)
      );
      if (response.status === 200) {
        await useCategoriesStore.getState().fetchCategories();
        toast.success("Kategorya uğurla silindi!");
        return true;
      } else {
        toast.error("Kategorya silinmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error deleting category:", error);
      toast.error("Kategorya silinmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
