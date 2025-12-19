import { create } from "zustand";
import { getErrorMessage } from "@/utils/getErrorMessage";
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type {
  CheckoutRoomDto,
  IReceiptResponse,
  IRoomUsageRequest,
  IRoomUsageResponse,
} from "@/models/room-usage";
import { toast } from "sonner";
import type {
  ICreateRoomUsageExtrasRequest,
  IRoomUsageExtra,
} from "@/models/room-usage-extra";

type TRoomUsageStore = {
  currentGuests: IRoomUsageResponse[];
  closedUsages: IRoomUsageResponse[];
  reservations: IRoomUsageResponse[];
  receipt: IReceiptResponse;
  extras: IRoomUsageExtra[];
  loading: boolean;
  error: string | null;
  fetchClosedUsages: () => Promise<void>;
  openRoom: (dto: IRoomUsageRequest) => Promise<boolean>;
  reserveRoom: (dto: IRoomUsageRequest) => Promise<boolean>;
  updateRoomUsage: (id: number, dto: IRoomUsageRequest) => Promise<boolean>;
  deleteRoomUsage: (id: number) => Promise<void>;
  closeRoom: (roomId: number, dto: CheckoutRoomDto) => Promise<boolean>;
  fetchCurrentGuests: () => Promise<void>;
  fetchReservations: () => Promise<void>;
  checkInReservedRoom: (roomId: number) => Promise<boolean>;
  fetchReciept: (usageId: number) => Promise<IReceiptResponse | null>;
  addExtras: (
    roomUsageId: number,
    dto: ICreateRoomUsageExtrasRequest
  ) => Promise<boolean>;
  fetchRoomUsageExtras: (roomUsageId: number) => Promise<IRoomUsageExtra[]>;
  removeRoomUsageExtra: (roomUsageId: number) => Promise<boolean>;
};

export const useRoomUsageStore = create<TRoomUsageStore>((set, get) => ({
  currentGuests: [],
  reservations: [],
  receipt: {} as IReceiptResponse,
  extras: [],
  loading: false,
  error: null,
  closedUsages: [],

  updateRoomUsage: async (id: number, data: Partial<IRoomUsageRequest>) => {
    const response = await api.patch(endpoints.roomUsage.edit(id), data);

    await get().fetchCurrentGuests();
    await get().fetchReservations();

    return response.data;
  },

  deleteRoomUsage: async (id: number) => {
    await api.delete(endpoints.roomUsage.delete(id));

    await get().fetchCurrentGuests();
    await get().fetchReservations();
    await get().fetchClosedUsages();
  },

  fetchClosedUsages: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.roomUsage.closedUsages);
      set({ closedUsages: response.data });
    } catch (error) {
      console.error(error);
      toast.error("Bağlanmış istifadə məlumatları alınmadı: " + getErrorMessage(error));
    } finally {
      set({ loading: false });
    }
  },
  openRoom: async (dto) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.roomUsage.open, dto);
      if (response.status === 201 || response.status === 200) {
        toast.success("Otaq uğurla açıldı (Check-in)!");
        await get().fetchCurrentGuests();
        return true;
      }
      toast.error("Otaq açılmadı: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Otaq açılmadı: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },

  reserveRoom: async (dto) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.roomUsage.reserve, dto);
      if (response.status === 201 || response.status === 200) {
        toast.success("Otaq uğurla rezerv edildi!");
        await get().fetchReservations();
        return true;
      }
      toast.error("Rezervasiya edilmədi: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Rezervasiya edilmədi: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },

  checkInReservedRoom: async (roomId) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.roomUsage.checkin(roomId));
      if (response.status === 201 || response.status === 200) {
        toast.success("Otaq uğurla check-in edildi!");
        await get().fetchReservations();
        return true;
      }
      toast.error("Check-in edilmədi: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Check-in edilmədi: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },
  closeRoom: async (roomUsageId, dto) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(
        endpoints.roomUsage.close(roomUsageId),
        dto
      );
      if (response.status === 201) {
        toast.success("Otaq uğurla bağlandı (Checkout)!");
        await get().fetchCurrentGuests();
        await get().fetchReservations();
        return true;
      }
      toast.error("Otaq bağlanmadı: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Otaq bağlanmadı: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },

  fetchCurrentGuests: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.roomUsage.currentGuests);
      set({ currentGuests: response.data });
    } catch (error) {
      console.error(error);
      toast.error("Cari qonaqlar siyahısı alınmadı: " + getErrorMessage(error));
    } finally {
      set({ loading: false });
    }
  },

  fetchReservations: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.roomUsage.reservations);
      set({ reservations: response.data });
    } catch (error) {
      console.error(error);
      toast.error("Rezervasiyalar siyahısı alınmadı: " + getErrorMessage(error));
    } finally {
      set({ loading: false });
    }
  },

  fetchReciept: async (usageId: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.roomUsage.reciept(usageId));
      set({ receipt: response.data });
      return response.data;
    } catch (error) {
      console.error(error);
      toast.error("Qəbz məlumatları alınmadı: " + getErrorMessage(error));
      return null;
    } finally {
      set({ loading: false });
    }
  },
  addExtras: async (
    roomUsageId: number,
    dto: ICreateRoomUsageExtrasRequest
  ) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(
        endpoints.roomUsage.addExtras(roomUsageId),
        dto
      );
      if (response.status === 201 || response.status === 200) {
        toast.success("Əlavə xidmətlər uğurla əlavə olundu!");
        return true;
      }
      toast.error("Əlavə xidmətlər əlavə olunmadı: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Əlavə xidmətlər əlavə olunmadı: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },
  fetchRoomUsageExtras: async (roomUsageId: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(
        endpoints.roomUsage.fetchExtras(roomUsageId)
      );
      set({ extras: response.data });
      return response.data;
    } catch (error) {
      console.error(error);
      toast.error("Əlavə xidmətlər məlumatları alınmadı: " + getErrorMessage(error));
      return [];
    } finally {
      set({ loading: false });
    }
  },
  removeRoomUsageExtra: async (roomUsageId: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(
        endpoints.roomUsage.removeExtra(roomUsageId)
      );
      if (response.status === 200) {
        toast.success("Əlavə xidmət uğurla silindi!");
        return true;
      }
      toast.error("Əlavə xidmət silinmədi: " + response.statusText);
      return false;
    } catch (error) {
      console.error(error);
      toast.error("Əlavə xidmət silinmədi: " + getErrorMessage(error));
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
