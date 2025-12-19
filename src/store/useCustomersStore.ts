/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type { ICustomerListResponse, ICustomerRequest } from "@/models/customer";
import { toast } from "sonner";
import { create } from "zustand";

type TCustomerStore = {
  customers: ICustomerListResponse[];
  customer: ICustomerListResponse | null;
  loading: boolean;
  error: string | null;
  createCustomer: (customer: ICustomerRequest) => Promise<boolean>;
  fetchCustomers: () => Promise<void>;
  fetchCustomerById: (id: number) => Promise<ICustomerListResponse | null>;
  updateCustomer: (
    id: number,
    updatedData: ICustomerRequest
  ) => Promise<boolean>;
  deleteCustomer: (id: number) => Promise<boolean>;
};

export const useCustomersStore = create<TCustomerStore>()((set) => ({
  customers: [],
  customer: null,
  loading: false,
  error: null,

  createCustomer: async (customer) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.customers.create, {
        ...customer,
      });
      if (response.status === 201) {
        toast.success("Müştəri uğurla yaradıldı!");
        return true;
      } else {
        toast.error("Müştəri yaradılmadı: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error creating customer:", error);
      toast.error("Müştəri yaradılmadı: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },

  fetchCustomers: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.customers.getAll);
      set({ customers: response.data });
    } catch (error: any) {
      console.error("Error fetching customers:", error);
      toast.error("Müştəri siyahısı alınmadı: " + error.message);
    } finally {
      set({ loading: false });
    }
  },

  fetchCustomerById: async (id: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.customers.getById(id));
      set({ customer: response.data });
      return response.data;
    } catch (error: any) {
      console.error("Error fetching customer by ID:", error);
      toast.error("Müştəri məlumatları alınmadı: " + error.message);
      return null;
    } finally {
      set({ loading: false });
    }
  },

  updateCustomer: async (id: number, updatedData: ICustomerRequest) => {
    try {
      set({ loading: true, error: null });
      const response = await api.put(
        endpoints.customers.update(id),
        updatedData
      );
      if (response.status === 200) {
        toast.success("Müştəri məlumatları uğurla yeniləndi!");
        return true;
      } else {
        toast.error("Müştəri məlumatları yenilənmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error updating customer:", error);
      toast.error("Müştəri məlumatları yenilənmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },

  deleteCustomer: async (id: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(endpoints.customers.delete(id));
      if (response.status === 200) {
        await useCustomersStore.getState().fetchCustomers();
        toast.success("Müştəri uğurla silindi!");
        return true;
      } else {
        toast.error("Müştəri silinmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error deleting customer:", error);
      toast.error("Müştəri silinmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
