/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/common/api/axiosInstance"
import { endpoints } from "@/common/api/endpoints"
import type { IEmployeeRequest, IEmployee, IGroupedEmployees } from "@/models/employee"
import { toast } from "sonner"
import { create } from "zustand"

type TEmployeeStore = {
  employees: IEmployee[]
  groupedEmployees: IGroupedEmployees | null
  employee: IEmployee | null
  loading: boolean
  error: string | null
  createEmployee: (employee: IEmployeeRequest) => Promise<boolean>
  fetchEmployees: () => Promise<void>
  fetchGroupedEmployees: () => Promise<void>
  fetchEmployeeById: (id: number) => Promise<IEmployee | null>
  updateEmployee: (id: number, updatedData: Partial<IEmployeeRequest>) => Promise<boolean>
  deleteEmployee: (id: number) => Promise<boolean>
}

export const useEmployeesStore = create<TEmployeeStore>()((set) => ({
  employees: [],
  groupedEmployees: null,
  employee: null,
  loading: false,
  error: null,

  createEmployee: async (employee) => {
    try {
      set({ loading: true, error: null })
      const response = await api.post(endpoints.employees.create, {
        ...employee,
      })
      if (response.status === 201) {
        toast.success("İşçi uğurla yaradıldı!")
        return true
      } else {
        toast.error("İşçi yaradılmadı: " + response.statusText)
        return false
      }
    } catch (error: any) {
      console.error("Error creating employee:", error)
      toast.error("İşçi yaradılmadı: " + error.message)
      return false
    } finally {
      set({ loading: false })
    }
  },

  fetchEmployees: async () => {
    try {
      set({ loading: true, error: null })
      const response = await api.get(endpoints.employees.getAll)
      set({ employees: response.data })
    } catch (error: any) {
      console.error("Error fetching employees:", error)
      toast.error("İşçi siyahısı alınmadı: " + error.message)
    } finally {
      set({ loading: false })
    }
  },

  fetchGroupedEmployees: async () => {
    try {
      set({ loading: true, error: null })
      const response = await api.get(endpoints.employees.getGrouped)
      set({ groupedEmployees: response.data })
    } catch (error: any) {
      console.error("Error fetching grouped employees:", error)
      toast.error("Qruplaşdırılmış işçi siyahısı alınmadı: " + error.message)
    } finally {
      set({ loading: false })
    }
  },

  fetchEmployeeById: async (id: number) => {
    try {
      set({ loading: true, error: null })
      const response = await api.get(endpoints.employees.getById(id))
      set({ employee: response.data })
      return response.data
    } catch (error: any) {
      console.error("Error fetching employee by ID:", error)
      toast.error("İşçi məlumatları alınmadı: " + error.message)
      return null
    } finally {
      set({ loading: false })
    }
  },

  updateEmployee: async (id: number, updatedData: Partial<IEmployeeRequest>) => {
    try {
      set({ loading: true, error: null })
      const response = await api.put(endpoints.employees.update(id), updatedData)
      if (response.status === 200) {
        toast.success("İşçi məlumatları uğurla yeniləndi!")
        return true
      } else {
        toast.error("İşçi məlumatları yenilənmədi: " + response.statusText)
        return false
      }
    } catch (error: any) {
      console.error("Error updating employee:", error)
      toast.error("İşçi məlumatları yenilənmədi: " + error.message)
      return false
    } finally {
      set({ loading: false })
    }
  },

  deleteEmployee: async (id: number) => {
    try {
      set({ loading: true, error: null })
      const response = await api.delete(endpoints.employees.delete(id))
      if (response.status === 200) {
        await useEmployeesStore.getState().fetchGroupedEmployees()
        toast.success("İşçi uğurla silindi!")
        return true
      } else {
        toast.error("İşçi silinmədi: " + response.statusText)
        return false
      }
    } catch (error: any) {
      console.error("Error deleting employee:", error)
      toast.error("İşçi silinmədi: " + error.message)
      return false
    } finally {
      set({ loading: false })
    }
  },
}))
