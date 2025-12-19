export interface ICustomerListResponse {
  id: number
  firstName: string
  lastName: string
  fatherName?: string
  finCode?: string
  phone?: string
  hotelId: number
  createdAt: string
}

export interface ICustomerRequest {
  firstName: string
  lastName: string
  fatherName?: string
  finCode?: string
  phone?: string
}
