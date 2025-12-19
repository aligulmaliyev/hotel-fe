import api from "@/common/api/axiosInstance";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { endpoints } from "@/common/api/endpoints";
import type {
  ICreateRoomAssignment,
  ICreateOrderAssignment,
} from "@/constants/assignment";
import { toast } from "sonner";
import { create } from "zustand";

export interface WaiterAvailabilityResponseDto {
  id: number;
  name: string;
  available: boolean;
}

export interface CreateRoomUsageAssignmentDto {
  roomUsageId: number;
  waiterId: number;
}

type TProductStore = {
  avialableAssignmentWaiters: WaiterAvailabilityResponseDto[];
  loading: boolean;
  error: string | null;
  createAssignmentForRoom: (data: ICreateRoomAssignment) => Promise<void>;
  createAssignmentForOrder: (data: ICreateOrderAssignment) => Promise<void>;
  createAssignmentForRoomUsage: (
    data: CreateRoomUsageAssignmentDto
  ) => Promise<void>;
  fetchWaiters: () => Promise<void>;
};

export const useAssignmentsStore = create<TProductStore>()((set) => ({
  avialableAssignmentWaiters: [],
  loading: false,
  error: null,
  createAssignmentForRoomUsage: async (data: CreateRoomUsageAssignmentDto) => {
    try {
      set({ loading: true, error: null });
      await api.post(endpoints.assignment.roomUsage, data);
    } catch (error) {
      toast.error(
        "Otaq istifadəsi üçün ofsiyant təyin edilə bilmədi: " + getErrorMessage(error)
      );
    } finally {
      set({ loading: false });
    }
  },
  createAssignmentForRoom: async (data: ICreateRoomAssignment) => {
    try {
      set({ loading: true, error: null });
      await api.post(endpoints.assignment.createAssignmentForRoom, data);
    } catch (error) {
      toast.error("Otaqa ofsiyant təyin edilə bilmədi: " + getErrorMessage(error));
    } finally {
      set({ loading: false });
    }
  },
  createAssignmentForOrder: async (data: ICreateOrderAssignment) => {
    try {
      set({ loading: true, error: null });
      await api.post(endpoints.assignment.createAssignmentForOrder, data);
    } catch (error) {
      toast.error(
        "Sifariş üçün ofsiyant təyin edilə bilmədi: " + getErrorMessage(error)
      );
    } finally {
      set({ loading: false });
    }
  },
  fetchWaiters: async () => {
    try {
      set({ loading: true, error: null });
      const response = await api.get<WaiterAvailabilityResponseDto[]>(
        endpoints.assignment.avialableAssignmentWaiters
      );
      set({ avialableAssignmentWaiters: response.data });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
}));
