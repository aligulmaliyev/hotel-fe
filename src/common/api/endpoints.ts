export const endpoints = {
  booking: {
    upsertConfig: (hotelId: number) =>
      `/hotels/${hotelId}/integrations/booking/config`,

    getConfig: (hotelId: number) =>
      `/hotels/${hotelId}/integrations/booking/config`,
    getReservations: (hotelId: number) =>
      `/hotels/${hotelId}/integrations/booking/reservations`,
  },
  reports: {
    rooms: "/reports/rooms",
    sales: "/reports/sales",
  },
  employees: {
    create: "/employees",
    getAll: "/employees",
    getGrouped: "/employees/grouped",
    getById: (id: number) => `/employees/${id}`,
    update: (id: number) => `/employees/${id}`,
    delete: (id: number) => `/employees/${id}`,
  },
  customers: {
    create: "/customers",
    getAll: "/customers",
    getById: (customerId: number) => `/customers/${customerId}`,
    update: (customerId: number) => `/customers/${customerId}`,
    delete: (customerId: number) => `/customers/${customerId}`,
  },
  roomUsage: {
    open: "/room-usage/open",
    reserve: "/room-usage/reserve",
    close: (roomId: number) => `/room-usage/close/${roomId}`,
    currentGuests: "/room-usage/current-guests",
    reservations: "/room-usage/reservations",
    checkin: (roomId: number) => `/room-usage/checkin/${roomId}`,
    reciept: (usageId: number) => `/room-usage/receipt/${usageId}`,
    closedUsages: "/room-usage/closed",
    fetchExtras: (roomUsageId: number) => `/room-usage/${roomUsageId}/extras`,
    addExtras: (roomUsageId: number) => `/room-usage/${roomUsageId}/extras`,
    removeExtra: (roomUsageId: number) => `/room-usage/${roomUsageId}/extra`,
    edit: (id: number) => `/room-usage/${id}`,
    delete: (id: number) => `/room-usage/${id}`,
  },
  products: {
    getAll: (hotelId: number) => `/products/${hotelId}`,
    create: "/products",
    getById: (id: number, hotelId: number) =>
      `/products/${id}/hotel/${hotelId}`,
    update: (id: number) => `/products/${id}`,
    delete: (id: number) => `/products/${id}`,
  },
  orders: {
    getAll: `/orders`,
    getById: (id: number, hotelId: number) => `/orders/${id}/hotel/${hotelId}`,
    delete: (id: number) => `/orders/${id}`,
  },
  assignment: {
    createAssignmentForRoom: `/assignments/room`,
    createAssignmentForOrder: `/assignments/order`,
    avialableAssignmentWaiters: "/assignments/waiters/availability",
    roomUsage: "/assignments/room-usage",
  },
  categories: {
    create: "/categories",
    getAll: (hotelId: number) => `/categories/${hotelId}`,
    getById: (id: number, hotelId: number) =>
      `/categories/${id}/hotel/${hotelId}`,
    update: (id: number) => `/categories/${id}`,
    delete: (id: number) => `/categories/${id}`,
  },
  rooms: {
    getAll: "/rooms",
    create: "/rooms",
    getById: (id: number) => `/rooms/${id}`,
    update: (id: number) => `/rooms/${id}`,
    delete: (id: number) => `/rooms/${id}`,
  },
  auth: {
    login: "/auth/login",
    logout: "/logout",
  },
} as const;

export type Endpoints = typeof endpoints;
