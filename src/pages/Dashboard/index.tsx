import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Building2,
  Sparkles,
  TrendingUp,
  ShoppingCart,
  Package,
  DollarSign,
  AlertCircle,
  CreditCard,
  Banknote,
  HelpCircle,
  Loader2,
} from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import type { IReportFilters } from "@/models/reports"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useReportsStore } from "@/store/useReportsStore"

export default function DashboardPage() {
  const [chartPeriod, setChartPeriod] = useState<"daily" | "weekly" | "monthly">("daily")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [paymentTypeFilter, setPaymentTypeFilter] = useState<"all" | "cash" | "online">("all")
  const {
    roomsReport,
    salesReport,
    loadingRooms,
    loadingSales,
    errorRooms,
    errorSales,
    fetchRoomsReport,
    fetchSalesReport,
  } = useReportsStore()

  useEffect(() => {
    const filters: IReportFilters = {
      period: chartPeriod,
    }
    fetchRoomsReport(filters)
    fetchSalesReport(filters)
  }, [fetchRoomsReport, fetchSalesReport])

  const applyFilters = () => {
    const filters: IReportFilters = {
      period: chartPeriod,
    }

    if (startDate) {
      const isoStartDate = new Date(startDate).toISOString()
      filters.startDate = isoStartDate
    }
    if (endDate) {
      const isoEndDate = new Date(endDate).toISOString()
      filters.endDate = isoEndDate
    }
    if (paymentTypeFilter !== "all") {
      filters.paymentType = paymentTypeFilter
    }

    fetchRoomsReport(filters)
    fetchSalesReport(filters)
  }

  const paymentStats = useMemo(() => {
    const stats = {
      cash: { count: 0, total: 0 },
      online: { count: 0, total: 0 },
    }

    salesReport.rooms?.forEach((room) => {
      if (room.lastUsage?.paymentType === "cash") {
        stats.cash.count++
        stats.cash.total += Math.max(0, room.lastUsage?.totalPrice || 0)
      } else if (room.lastUsage?.paymentType === "online") {
        stats.online.count++
        stats.online.total += Math.max(0, room.lastUsage?.totalPrice || 0)
      }
    })

    return stats
  }, [salesReport.rooms])

  const filteredRooms = useMemo(() => {
    if (paymentTypeFilter === "all") return roomsReport.rooms

    return roomsReport.rooms.filter((room) => {
      if (paymentTypeFilter === "cash") return room.lastUsage?.paymentType === "cash"
      if (paymentTypeFilter === "online") return room.lastUsage?.paymentType === "online"
      return false
    })
  }, [paymentTypeFilter, roomsReport.rooms])

  const salesStats = useMemo(() => {
    const totalOrders = salesReport.orders?.length || 0
    const totalProducts =
      salesReport.orders?.reduce((sum, order) => {
        return sum + (order.items?.reduce((itemSum, item) => itemSum + (item.quantity || 0), 0) || 0)
      }, 0) || 0
    const totalSales = salesReport.orders?.reduce((sum, order) => sum + (order.totalPrice || 0), 0) || 0
    const totalExtras =
      salesReport.extras?.reduce((sum, extra) => sum + (Number.parseFloat(String(extra.price || 0)) || 0), 0) || 0
    const totalDamages =
      salesReport.extras
        ?.filter((extra) => extra.isDamage)
        .reduce((sum, extra) => sum + (Number.parseFloat(String(extra.price || 0)) || 0), 0) || 0

    return {
      total_orders: totalOrders,
      total_products: totalProducts,
      total_sales: totalSales,
      total_extras: totalExtras,
      total_damages: totalDamages,
    }
  }, [salesReport.orders, salesReport.extras])

  const isLoading = loadingRooms || loadingSales

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Hotel İdarəetmə Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">Otaq və Satış Hesabatları</p>
        </div>

        {/* Filter Section */}
        <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Filterlər</CardTitle>
            <CardDescription>Hesabat dövrünü, tarix aralığını və ödəniş tipini seçin</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button
                variant={chartPeriod === "daily" ? "default" : "outline"}
                onClick={() => setChartPeriod("daily")}
                className="flex-1 min-w-[100px]"
              >
                Günlük
              </Button>
              <Button
                variant={chartPeriod === "weekly" ? "default" : "outline"}
                onClick={() => setChartPeriod("weekly")}
                className="flex-1 min-w-[100px]"
              >
                Həftəlik
              </Button>
              <Button
                variant={chartPeriod === "monthly" ? "default" : "outline"}
                onClick={() => setChartPeriod("monthly")}
                className="flex-1 min-w-[100px]"
              >
                Aylıq
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Ödəniş Tipi</label>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={paymentTypeFilter === "all" ? "default" : "outline"}
                  onClick={() => setPaymentTypeFilter("all")}
                  className="flex-1 min-w-[100px]"
                >
                  Hamısı
                </Button>
                <Button
                  variant={paymentTypeFilter === "cash" ? "default" : "outline"}
                  onClick={() => setPaymentTypeFilter("cash")}
                  className="flex-1 min-w-[100px] gap-2"
                >
                  <Banknote className="h-4 w-4" />
                  Nağd
                </Button>
                <Button
                  variant={paymentTypeFilter === "online" ? "default" : "outline"}
                  onClick={() => setPaymentTypeFilter("online")}
                  className="flex-1 min-w-[100px] gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  Online
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 items-end">
              <div className="flex-1 min-w-[150px] space-y-2">
                <label className="text-sm font-medium">Başlanğıc tarixi</label>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex-1 min-w-[150px] space-y-2">
                <label className="text-sm font-medium">Bitmə tarixi</label>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full" />
              </div>
              <Button variant="secondary" className="min-w-[100px]" onClick={applyFilters} disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Tətbiq et"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Error Messages */}
        {(errorRooms || errorSales) && (
          <Card className="border-destructive/50 bg-destructive/10">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <div>
                  {errorRooms && <p>Otaq hesabatı xətası: {errorRooms}</p>}
                  {errorSales && <p>Satış hesabatı xətası: {errorSales}</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Payment Statistics */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-primary" />
            Ödəniş Statistikası
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Nağd Ödənişlər</CardTitle>
                <Banknote className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₼{(paymentStats.cash.total || 0).toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{paymentStats.cash.count} ödəniş</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Online Ödənişlər</CardTitle>
                <CreditCard className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₼{paymentStats.online.total.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{paymentStats.online.count} ödəniş</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Rooms Stats */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            Otaq Statistikası
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cəmi Otaqlar</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{roomsReport.totalRooms || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Ümumi otaq sayı</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Doluluk Nisbəti</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{roomsReport.occupancyRate || 0}%</div>
                <p className="text-xs text-muted-foreground mt-1">Seçilmiş dövrdə</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mövcud</CardTitle>
                <Sparkles className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{roomsReport.availableRooms || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">İstifadəyə hazır</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Gəlir</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₼{(roomsReport.totalRevenue || 0).toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Otaqlardan gəlir</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Populyar Tip</CardTitle>
                <Sparkles className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{roomsReport.mostUsedRoomType || "N/A"}</div>
                <div className="text-sm">Say: {roomsReport.mostUsedRoomCount || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Ən çox bron edilən</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sales Stats */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-primary" />
            Satış Statistikası
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cəmi Sifarişlər</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{salesStats.total_orders}</div>
                <p className="text-xs text-muted-foreground mt-1">Ümumi sifariş sayı</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cəmi Məhsullar</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{salesStats.total_products}</div>
                <p className="text-xs text-muted-foreground mt-1">Satılan məhsul sayı</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satış Gəliri</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₼{salesStats.total_sales.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Sifarişlərdən gəlir</p>
              </CardContent>
            </Card>

            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Zərərlər</CardTitle>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">₼{salesStats.total_damages.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Ziyan və zərərlər</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Room Details */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            Otaq Detalları
          </h2>
          <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Son İstifadə Məlumatları</CardTitle>
              <CardDescription>Otaqların son istifadə tarixçəsi və ödəniş məlumatları</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingRooms ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredRooms.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">Məlumat tapılmadı</div>
              ) : (
                <div className="space-y-4">
                  {filteredRooms.map((room, index) => (
                    <div
                      key={index}
                      className="flex flex-wrap items-start gap-4 p-4 rounded-lg border border-border/50 bg-background/50"
                    >
                      <div className="flex-1 min-w-[200px] space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-lg">Otaq {room.roomNumber || room.number}</span>
                          <span className="text-sm px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {room.status}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Mərtəbə: {room.floor} | Tip: {room.type}
                        </div>
                      </div>
                      {room.lastUsage && (
                        <div className="flex-1 min-w-[300px] space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">Başlama:</span>
                            <span>{new Date(room.lastUsage.startTime || "").toLocaleString("az-AZ")}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">Bitmə:</span>
                            <span>{new Date(room.lastUsage.endTime || "").toLocaleString("az-AZ")}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {room.lastUsage.paymentType === "cash" ? (
                                <Banknote className="h-4 w-4 text-green-600" />
                              ) : room.lastUsage.paymentType === "online" ? (
                                <CreditCard className="h-4 w-4 text-blue-600" />
                              ) : (
                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                              )}
                              <span className="text-sm">
                                {room.lastUsage.paymentType === "cash"
                                  ? "Nağd"
                                  : room.lastUsage.paymentType === "online"
                                    ? "Online"
                                    : "Məlum deyil"}
                              </span>
                            </div>
                            <span className="font-semibold text-lg">₼{room.lastUsage.totalPrice || 0}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Orders Details */}
        {salesReport.orders && salesReport.orders.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <ShoppingCart className="h-6 w-6 text-primary" />
              Sifariş Detalları
            </h2>
            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Bütün Sifarişlər</CardTitle>
                <CardDescription>Müştəri sifarişləri və məhsul məlumatları</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingSales ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {salesReport.orders.map((order, index) => (
                      <div key={index} className="p-4 rounded-lg border border-border/50 bg-background/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">Sifariş #{order.orderNumber}</span>
                          <span className="font-semibold text-lg">₼{order.totalPrice || 0}</span>
                        </div>
                        <div className="space-y-2">
                          {order.items?.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">
                                {item.name} x {item.quantity}
                              </span>
                              <span>₼{(item.price || 0) * (item.quantity || 0)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Extras Details */}
        {salesReport.extras && salesReport.extras.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Package className="h-6 w-6 text-primary" />
              Əlavə Xidmətlər və Zərərlər
            </h2>
            <Card className="border-border/40 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Əlavələr</CardTitle>
                <CardDescription>Əlavə xidmətlər və ziyan məlumatları</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingSales ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {salesReport.extras.map((extra, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border ${extra.isDamage
                          ? "border-destructive/50 bg-destructive/10"
                          : "border-border/50 bg-background/50"
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {extra.isDamage ? (
                              <AlertCircle className="h-4 w-4 text-destructive" />
                            ) : (
                              <Package className="h-4 w-4 text-primary" />
                            )}
                            <span className="font-medium">{extra.title}</span>
                          </div>
                          <span className={`font-semibold ${extra.isDamage ? "text-destructive" : ""}`}>
                            ₼{extra.price}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          {extra.isDamage ? "Zərər" : "Əlavə xidmət"}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}