import { DeleteButton } from "@/components/shared/DeleteButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye } from "lucide-react"
import { Link } from "react-router"
import { useOrdersStore } from "@/store/useOrders"
import { orderStatusColors, orderStatusLabel } from "@/constants/order"
import type { IOrderResponse } from "@/models/order"
import { format, isToday } from "date-fns"

export const OrderTable = ({ orders }: { orders: IOrderResponse[], }) => {
    const { deleteOrder } = useOrdersStore();

    const handleDeleteOrder = async (id: number) => {
        await deleteOrder(id);
    };

    function formatDateTime(date: Date): string {
        if (isToday(date)) {
            return format(date, 'HH:mm');
        }
        return format(date, 'dd.MM.yyyy');
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Sifariş №</TableHead>
                    <TableHead>Otaq</TableHead>
                    <TableHead>Məhsullar</TableHead>
                    <TableHead>Cəmi</TableHead>
                    <TableHead>Sifariş tarixi</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ofsiant</TableHead>
                    <TableHead className="text-right">Əməliyyatlar</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {orders?.map((order: IOrderResponse) => (
                    <TableRow key={order.id}>
                        <TableCell>{order?.orderNumber}</TableCell>
                        <TableCell>{order?.roomNumber}</TableCell>
                        <TableCell><div className="max-w-xs">
                            {order.items.slice(0, 2).map((item, idx) => (
                                <div key={idx} className="text-sm">
                                    {item.name} x{item.quantity}
                                </div>
                            ))}
                            {order.items.length > 2 && (
                                <div className="text-xs text-gray-500">+{order.items.length - 2} daha...</div>
                            )}
                        </div></TableCell>

                        <TableCell>₼{order.totalPrice}</TableCell>
                        <TableCell>{formatDateTime(order.createdAt)}</TableCell>

                        <TableCell>
                            <Badge
                                className={
                                    orderStatusColors[
                                    order.status as keyof typeof orderStatusColors
                                    ]
                                }
                            >
                                {
                                    orderStatusLabel[order.status]
                                }
                            </Badge>
                        </TableCell>
                        <TableCell>{order.waiterName || "Təyin edilməyib"}</TableCell>
                        <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                                <Button variant="ghost" size="sm" asChild>
                                    <Link to={`/orders/${order.id}`}>
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <DeleteButton
                                    onDelete={() => handleDeleteOrder(order.id)}
                                    modalTitle="Yeməyi silmək istəyirsiniz?"
                                    modalDescription="Bu əməliyyatı təsdiqlədikdə seçilmiş yemək və onun bütün məlumatları sistemdən silinəcək. Bu proses geri qaytarıla bilməz."
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
