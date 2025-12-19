import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Trash2, User, Clock, Utensils, DollarSign } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router"
import { useOrdersStore } from "@/store/useOrders"
import { orderStatusColors, orderStatusLabel } from "@/constants/order"
import { format } from 'date-fns';
import { OrderStatus } from "@/common/enums/OrderStatus"
import type { ISingleOrderItem } from "@/models/order"
import { useAssignmentsStore } from "@/store/useAssingment"
import type { ICreateOrderAssignment } from "@/constants/assignment"


export const OrderDetail = () => {
    const navigate = useNavigate()
    const params = useParams()
    const orderId = Number(params?.id);
    const { fetchOrderById, deleteOrder, loading, order, updateOrderStatus } = useOrdersStore()
    const { fetchWaiters, avialableAssignmentWaiters } = useAssignmentsStore()
    const { createAssignmentForOrder } = useAssignmentsStore()
    const [orderStatus, setOrderStatus] = useState(order?.status || OrderStatus.PENDING)

    const handleStatusChange = async (newStatus: OrderStatus) => {
        if (!order) return;
        setOrderStatus(newStatus)
        await updateOrderStatus(order.id, newStatus);
    }

    const handleWaiterChange = async (waiterId: string) => {
        const requestModel = {
            waiterId: Number(waiterId),
            orderId
        } as ICreateOrderAssignment
        createAssignmentForOrder(requestModel)
    }

    const handleDelete = async () => {
        deleteOrder(orderId)
        navigate('/orders')
    }

    const fetchSingleOrder = async () => {
        if (orderId) {
            const res = await fetchOrderById(orderId)
            console.log(res)
        }
    }

    useEffect(() => {
        fetchSingleOrder()
        fetchWaiters()
    }, [orderId])
    
    if (loading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link to="/orders">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded w-32 mt-2 animate-pulse"></div>
                    </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    if (!order) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">Sifariş tapılmadı</p>
                <Button asChild className="mt-4">
                    <Link to="/orders">Sifarişlərə qayıt</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link to="/orders">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold">{order?.orderNumber}</h1>
                        <p className="text-muted-foreground">Sifariş detalları</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Sil
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Order Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Sifariş Məlumatları
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Sifariş Nömrəsi</p>
                                <p className="font-semibold">{order?.orderNumber}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Status</p>
                                <div className="mt-1">
                                    <Select defaultValue={orderStatus} onValueChange={handleStatusChange} disabled={loading}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={OrderStatus.PENDING}>Gözləyir</SelectItem>
                                            <SelectItem value={OrderStatus.PREPARING}>Hazırlanır</SelectItem>
                                            <SelectItem value={OrderStatus.READY}>Hazırdır</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Tarix</p>
                                <p className="font-semibold">{format(order?.createdAt, 'dd-MM-yyyy')}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Vaxt</p>
                                <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span className="font-semibold">{format(order?.createdAt, 'HH:mm')}</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Masa Nömrəsi</p>
                                <p className="font-semibold">{order?.roomNumber || "Təyin edilməyib"}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Status</p>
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
                            </div>
                        </div>


                        <div>
                            <p className="text-sm font-medium text-gray-500">Ofisiant</p>
                            <div className="mt-1">
                                <Select value={order?.waiterId?.toString()} onValueChange={handleWaiterChange} disabled={loading}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Seçin" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {avialableAssignmentWaiters?.map((waiter) => (
                                            <SelectItem key={waiter.id} value={waiter.id.toString()}>
                                                {waiter.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Order Items */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Utensils className="h-5 w-5" />
                        Sifariş Məhsulları ({order?.items?.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {order?.items?.map((item: ISingleOrderItem) => (
                            <div key={item?.id} className="border rounded-lg p-4">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg">{item.name}</h3>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="text-sm text-gray-600">
                                                <span className="font-medium">Miqdar:</span> {item.quantity}
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                <span className="font-medium">Qiymət:</span> ₼{item.price}
                                            </div>
                                            <div className="text-sm font-semibold">
                                                <span className="font-medium">Cəmi:</span> ₼{item.totalPrice}
                                            </div>
                                        </div>

                                        {item?.note && (
                                            <div className="mt-2">
                                                <p className="text-sm text-[#3E8656]">
                                                    <strong>Qeyd:</strong> {item.note}
                                                </p>
                                            </div>
                                        )}

                                        {item?.addons && item?.addons?.length > 0 && (
                                            <div className="mt-2">
                                                <p className="text-sm font-medium text-gray-700">Əlavələr:</p>
                                                <div className="flex flex-wrap gap-1 mt-1">
                                                    {item?.addons?.map((addon: string, addonIndex: number) => (
                                                        <Badge key={addonIndex} variant="secondary" className="text-xs">
                                                            {addon}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-5 w-5" />
                                    <span className="text-xl font-bold">Ümumi məbləğ:</span>
                                </div>
                                <span className="text-2xl font-bold text-green-600">₼{order?.totalPrice}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
