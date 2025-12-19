import { OrderStatus } from "@/common/enums/OrderStatus"

export const orderStatusColors: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: "bg-yellow-100 text-yellow-800 border-yellow-200",
    [OrderStatus.PREPARING]: "bg-[#DFF5E7] text-[#4EA36C] border-[#C2ECCF]",
    [OrderStatus.READY]: "bg-green-100 text-green-800 border-green-200",
}

export const orderStatusLabel: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: "Gözləyir",
    [OrderStatus.PREPARING]: "Hazırlanır",
    [OrderStatus.READY]: "Hazırdır",
}