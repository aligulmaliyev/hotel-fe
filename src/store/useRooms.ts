/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/common/api/axiosInstance";
import { endpoints } from "@/common/api/endpoints";
import type { IRoomListResponse, IRoomRequest, ISingleRoomResponse } from "@/models/room";
import { toast } from "sonner";
import { create } from "zustand";

type TRoomStore = {
  rooms: IRoomListResponse[];
  room: ISingleRoomResponse | null;
  loading: boolean;
  error: string | null;
  createRoom: (room: IRoomRequest) => Promise<boolean>;
  fetchRooms: () => Promise<void>;
  fetchRoomById: (
    roomId: number
  ) => Promise<ISingleRoomResponse | null>;
  updateRoom: (
    roomId: number,
    updatedData: IRoomRequest
  ) => Promise<boolean>;
  deleteRoom: (roomId: number) => Promise<boolean>;
};

export const useRoomsStore = create<TRoomStore>()((set) => ({
  rooms: [],
  room: null,
  loading: false,
  error: null,
  createRoom: async (room) => {
    try {
      set({ loading: true, error: null });
      const response = await api.post(endpoints.rooms.create, room);
      if (response.status === 201) {
        toast.success("Otaq uğurla yaradıldı!");
        return true;
      } else {
        toast.error("Otaq yaradılmadı: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error creating room:", error);
      toast.error("Otaq yaradılmadı: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  fetchRooms: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.rooms.getAll);
      set({ rooms: response.data });
    } catch (error: any) {
      console.error("Error fetching rooms:", error);
      toast.error("Otaq siyahısı alınmadı: " + error.message);
    } finally {
      set({ loading: false });
    }
  },
  fetchRoomById: async (roomId: number) => {
    try {
      set({ loading: true, error: null });
      const response = await api.get(endpoints.rooms.getById(roomId));
      set({ room: response.data });
      return response.data;
    } catch (error: any) {
      console.error("Error fetching room by ID:", error);
      toast.error("Otaq məlumatları alınmadı: " + error.message);
      return null;
    } finally {
      set({ loading: false });
    }
  },
  updateRoom: async (roomId: number, updatedData) => {
    try {
      set({ loading: true, error: null });
      const response = await api.put(
        endpoints.rooms.update(roomId),
        updatedData
      );
      if (response.status === 200) {
        toast.success("Otaq məlumatları uğurla yeniləndi!");
        return true;
      } else {
        toast.error("Otaq məlumatları yenilənmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error updating room:", error);
      toast.error("Otaq məlumatları yenilənmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
  deleteRoom: async (roomId) => {
    try {
      set({ loading: true, error: null });
      const response = await api.delete(endpoints.rooms.delete(roomId));
      if (response.status === 200) {
         await useRoomsStore.getState().fetchRooms();
        toast.success("Otaq uğurla silindi!");
        return true;
      } else {
        toast.error("Otaq silinmədi: " + response.statusText);
        return false;
      }
    } catch (error: any) {
      console.error("Error deleting room:", error);
      toast.error("Otaq silinmədi: " + error.message);
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
