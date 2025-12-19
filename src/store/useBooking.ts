import { create } from "zustand";
import axios from "axios";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { toast } from "sonner";
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type {
  IBookingConfig,
  IReservation,
  IUpsertBookingConfigRequest,
} from "@/models/booking";

type TBooking = {
  config: IBookingConfig | null;
  loading: boolean;
  error: string | null;

  getConfig: (hotelId: number) => Promise<void>;
  upsertConfig: (
    hotelId: number,
    data: IUpsertBookingConfigRequest
  ) => Promise<boolean>;
  clear: () => void;
  reservations: IReservation[];
  fetchReservations: (hotelId: number) => Promise<void>;
};

export const useBooking = create<TBooking>()((set, get) => ({
  config: null,
  loading: false,
  error: null,
  reservations: [],
  clear: () => set({ config: null, error: null }),

  fetchReservations: async (hotelId: number) => {
    try {
      set({ loading: true, error: null });
      const res = await api.get(endpoints.booking.getReservations(hotelId));
      set({ reservations: res.data });
    } catch (error) {
      console.error("Error fetching booking reservation:", error);
      toast.error("Reservation alınmadı.");
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },

  getConfig: async (hotelId: number) => {
    try {
      set({ loading: true, error: null });
      const res = await api.get(endpoints.booking.getConfig(hotelId));
      set({ config: res.data as IBookingConfig });
    } catch (error) {
      console.error("Error fetching booking config:", error);
      toast.error(
        "Booking konfiqi alınmadı: " +
          ((axios.isAxiosError(error) && error.response?.data?.message) || getErrorMessage(error))
      );
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },

  upsertConfig: async (hotelId: number, data: IUpsertBookingConfigRequest) => {
    try {
      set({ loading: true, error: null });
      const res = await api.post(endpoints.booking.upsertConfig(hotelId), data);
      if (res.status === 200 || res.status === 201) {
        toast.success("Booking konfiqurasiya saxlanıldı!");
        await get().getConfig(hotelId);
        return true;
      }
      toast.error("Konfiq saxlanılmadı: " + res.statusText);
      return false;
    } catch (error) {
      console.error("Error saving booking config:", error);
      toast.error(
        "Konfiq saxlanılmadı: " +
          ((axios.isAxiosError(error) && error.response?.data?.message) || getErrorMessage(error))
      );
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
