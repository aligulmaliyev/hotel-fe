import type { Statuses } from "@/common/enums/Statuses"
import type { UserRole } from "@/common/enums/UserRole"

export interface IEmployeeRequest {
  username: string
  email: string
  password: string
  name?: string
  accountStatus?: Statuses
  roles: UserRole[]
  hotelId: number
}

export interface IEmployee {
  id: number
  username: string
  email: string
  name: string
  accountStatus: Statuses
  roles: UserRole[]
  hotelId: number
  hotelName: string
}

export interface IGroupedEmployees {
  receptionists: IEmployee[]
  waiters: IEmployee[]
}
