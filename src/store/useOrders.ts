import api from "@/common/api/axiosInstance";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { endpoints } from "@/common/api/endpoints";
import type { OrderStatus } from "@/common/enums/OrderStatus";
import type { IOrderResponse, ISingleOrderResponse } from "@/models/order";
import { toast } from "sonner";
import { create } from "zustand";

type TProductStore = {
  orders: IOrderResponse[];
  order: ISingleOrderResponse | null;
  loading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  fetchOrderById: (orderId: number) => Promise<ISingleOrderResponse | null>;
  updateOrderStatus: (id:number, status: OrderStatus) => Promise<boolean>;
  deleteOrder: (orderId: number) => Promise<boolean>;
};

export const useOrdersStore = create<TProductStore>()((set) => ({
  orders: [],
  order: null,
  loading: false,
  error: null,
  fetchOrders: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.orders.getAll);
      set({ orders: response.data });
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Sifariş siyahısı alınmadı: " + getErrorMessage(error));
    } finally {
      set({ loading: false });
    }
  },
  fetchOrderById: async (orderId: number) => {
    const user = JSON.parse(localStorage.getItem("user")!);

    try {
      set({ loading: true, error: null });
      const response = await api.get(
        endpoints.orders.getById(orderId, user.hotelId)
      );
      set({ order: response.data });
      return response.data;
    } catch (error) {
      console.error("Error fetching order by ID:", error);
      toast.error("Sifariş məlumatları alınmadı: " + getErrorMessage(error));
      return null;
    } finally {
      set({ loading: false });
    }
  },
  updateOrderStatus: async (id:number, status: OrderStatus): Promise<boolean> => {
    try {
      set({ loading: true, error: null });
      const res = await api.put(`/orders/${id}`, { status });
      toast.success("Status uğurla yeniləndi.");
      return res.data;
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Status yeniləmək mümkün olmadı. Zəhmət olmasa yenidən sınayın.");
      return false;
    } finally {
      set({ loading: false });
    }
  },
  deleteOrder: async (orderId) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(endpoints.orders.delete(orderId));
      if (response.status === 200) {
        await useOrdersStore.getState().fetchOrders();
        toast.success("Sifariş uğurla silindi!");
        return true;
      } else {
        toast.error("Sifariş silinmədi: " + response.statusText);
        return false;
      }
    } catch (error) {
      toast.error("Sifariş silinmədi: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
