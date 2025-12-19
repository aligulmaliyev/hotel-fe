import { create } from "zustand";
import { getErrorMessage } from "@/utils/getErrorMessage";
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import { toast } from "sonner";
import type { IReportFilters, IRoomsReport, ISalesReport } from "@/models/reports";
export interface IReportsStore {
  roomsReport: IRoomsReport;
  salesReport: ISalesReport;
  loadingRooms: boolean;
  loadingSales: boolean;
  errorRooms?: string;
  errorSales?: string;

  fetchRoomsReport: (filters?: IReportFilters) => Promise<void>;
  fetchSalesReport: (filters?: IReportFilters) => Promise<void>;
}

export const useReportsStore = create<IReportsStore>((set) => ({
  roomsReport: { rooms: [] },
  salesReport: { orders: [], extras: [], rooms: [] },
  loadingRooms: false,
  loadingSales: false,
  errorRooms: undefined,
  errorSales: undefined,

  fetchRoomsReport: async (filters) => {
    try {
      set({ loadingRooms: true, errorRooms: undefined });
      const response = await api.get(endpoints.reports.rooms, {
        params: filters,
      });
      set({ roomsReport: response.data });
    } catch (error) {
      console.error("Error fetching rooms report:", error);
      toast.error("Otaq hesabatı alınmadı: " + getErrorMessage(error));
      set({ errorRooms: getErrorMessage(error) });
    } finally {
      set({ loadingRooms: false });
    }
  },

  fetchSalesReport: async (filters) => {
    try {
      set({ loadingSales: true, errorSales: undefined });
      const response = await api.get(endpoints.reports.sales, {
        params: filters,
      });
      set({ salesReport: response.data });
    } catch (error) {
      console.error("Error fetching sales report:", error);
      toast.error("Satış hesabatı alınmadı: " + getErrorMessage(error));
      set({ errorSales: getErrorMessage(error) });
    } finally {
      set({ loadingSales: false });
    }
  },
}));
