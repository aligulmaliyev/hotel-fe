import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useOrdersStore } from "@/store/useOrders"
import { OrderStatus } from "@/common/enums/OrderStatus"
import { OrderTable } from "./OrderTable"

export const Orders = () => {
    const { fetchOrders, orders } = useOrdersStore()
    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")


    const pendingOrders = orders?.filter((o) => o.status === OrderStatus.PENDING).length
    const preparingOrders = orders?.filter((o) => o.status === OrderStatus.PREPARING).length
    const readyOrders = orders?.filter((o) => o.status === OrderStatus.READY).length

    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Sifarişlər</h1>
                    <p className="text-gray-600">Hotel sifarişlərini idarə edin</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-[#3E8656]">{orders?.length}</p>
                            <p className="text-sm text-gray-600">Ümumi</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
                            <p className="text-sm text-gray-600">Gözləyir</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-[#3E8656]">{preparingOrders}</p>
                            <p className="text-sm text-gray-600">Hazırlanır</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">{readyOrders}</p>
                            <p className="text-sm text-gray-600">Hazırdır</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                                placeholder="Sifariş nömrəsi, qonaq adı, telefon və ya otaq ilə axtarın..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4EA36C]"
                        >
                            <option value="all">Bütün statuslar</option>
                            <option value="pending">Gözləyir</option>
                            <option value="preparing">Hazırlanır</option>
                            <option value="ready">Hazırdır</option>
                            <option value="delivered">Çatdırılıb</option>
                            <option value="cancelled">Ləğv edilib</option>
                        </select>
                    </div>
                </CardContent>
            </Card>

            {/* Desktop Table */}
            <Card className="hidden lg:block">
                <CardHeader>
                    <CardTitle>Sifarişlər Siyahısı ({orders.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <OrderTable orders={orders} />
                </CardContent>
            </Card>
            {orders.length === 0 && (
                <Card>
                    <CardContent className="p-8 text-center">
                        <p className="text-gray-500">Heç bir sifariş tapılmadı</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
