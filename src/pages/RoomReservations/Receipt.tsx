import { PaymentType } from "@/common/enums/PaymentType";
import { RoomUsageType } from "@/common/enums/RoomUsageType";
import { Button } from "@/components/ui/button";
import { useRoomUsageStore } from "@/store/useRoomUsageStore";
import { Printer } from "lucide-react";
import { useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print";

export default function Receipt({ id }: { id?: number }) {
    const contentRef = useRef<HTMLDivElement>(null);
    const reactToPrintFn = useReactToPrint({ contentRef });
    const { fetchReciept, receipt } = useRoomUsageStore();

    const formatDuration = (duration: number, durationType: string): string => {
        if (durationType === RoomUsageType.HOURLY) {
            const hours = Math.floor(duration);
            const minutes = Math.round((duration - hours) * 60);

            if (minutes === 0) {
                return `${hours} saat`;
            }
            return `${hours} saat ${minutes} dəqiqə`;
        }

        return `${duration} gecə`;
    };

    const formatDateTimeWithHour = (dateString?: string | null) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleString("az-AZ", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString("az-AZ", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };


    const calculateRoomBasePrice = () => {
        if (!receipt?.roomUsage) return 0;
        const { roomPrice, duration } = receipt.roomUsage;
        return roomPrice * (duration || 0);
    };

    const calculateOrdersTotal = () => {
        return receipt?.orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;
    };

    const calculateExtrasTotal = () => {
        return receipt?.extras?.reduce((sum, e) => sum + e.price, 0) || 0;
    };

    const calculateSubtotal = () => {
        return calculateRoomBasePrice() + calculateOrdersTotal() + calculateExtrasTotal();
    };

    const calculateTotalDiscount = () => {
        return (receipt?.roomUsage?.discount || 0) + (receipt?.roomUsage?.additionalDiscount || 0);
    };

    const calculateGrandTotal = () => {
        return calculateSubtotal() - calculateTotalDiscount();
    };

    const roomBasePrice = calculateRoomBasePrice();
    const ordersTotal = calculateOrdersTotal();
    const extrasTotal = calculateExtrasTotal();
    const grandTotal = calculateGrandTotal();


    useEffect(() => {
        if (id) fetchReciept(id);
    }, [id]);

    if (!receipt) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-muted-foreground">Yüklənir...</div>
            </div>
        );
    }

    return (
        <>
            <style>{`
        @media print {
          body * { visibility: hidden; }
          .printable-receipt, .printable-receipt * { visibility: visible; }
          .printable-receipt { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
          @page { margin: 0.5cm; }
        }
      `}</style>

            <div ref={contentRef} className="min-h-screen bg-zinc-100 p-4 md:p-8 relative">
                <div className="mx-auto max-w-md">
                    <div className="printable-receipt bg-white p-8 font-mono text-sm shadow-lg">
                        {/* Header */}
                        <div className="text-center">
                            <div className="text-lg font-bold uppercase tracking-wide">{receipt?.hotel?.name}</div>
                            <div className="mt-1">{receipt?.hotel?.city}, {receipt?.hotel?.country}</div>
                            <div>{receipt?.hotel?.address}</div>
                            <div>Tel: {receipt?.hotel?.phone}</div>
                        </div>

                        <div className="border-t border-dashed border-gray-400 my-4"></div>

                        {/* Receipt Info */}
                        <div className="mb-3">
                            <div className="flex justify-between">
                                <span>Qəbz №:</span>
                                <span>{receipt?.roomUsage?.id.toString().padStart(6, "0")}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tarix:</span>
                                <span>{formatDateTime(receipt?.roomUsage?.createdAt)}</span>
                            </div>
                            <div className="mt-2 flex justify-between">
                                <span>Otaq №:</span>
                                <span className="font-bold">{receipt?.roomUsage?.room.number}</span>
                            </div>
                        </div>

                        <div className="border-t border-dashed border-gray-400 my-4"></div>

                        {/* Customer Info */}
                        {receipt?.roomUsage?.customer && (
                            <>
                                <div className="mb-3">
                                    <div className="font-bold uppercase">Müştəri Məlumatları</div>
                                    <div className="mt-1">
                                        {receipt?.roomUsage?.customer?.firstName} {receipt?.roomUsage?.customer?.lastName}
                                    </div>
                                    {receipt?.roomUsage?.customer?.finCode && <div>FIN: {receipt?.roomUsage?.customer?.finCode}</div>}
                                    {receipt?.roomUsage?.customer?.phone && <div>Tel: {receipt?.roomUsage?.customer?.phone}</div>}
                                </div>

                                <div className="border-t border-dashed border-gray-400 my-4"></div>
                            </>
                        )}

                        {/* Stay Info */}
                        <div className="mb-3">
                            <div className="flex justify-between">
                                <span>Giriş:</span>
                                <span>{formatDateTimeWithHour(receipt?.roomUsage?.startTime)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Çıxış:</span>
                                <span>{formatDateTimeWithHour(receipt?.roomUsage?.endTime)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Müddət:</span>
                                <span className="font-bold">
                                    {formatDuration(
                                        receipt?.roomUsage?.duration || 0,
                                        receipt?.roomUsage?.usageType
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="border-t border-dashed border-gray-400 my-4"></div>

                        {/* Room Charges */}
                        <div className="mb-2">
                            <div className="font-bold uppercase mb-1">Otaq haqqı</div>
                            <div className="flex justify-between">
                                <span>Otaq {receipt?.roomUsage?.room.number}</span>
                                <span>{receipt?.roomUsage?.roomPrice.toFixed(2)} AZN</span>
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>
                                    × {formatDuration(
                                        receipt?.roomUsage?.duration || 0,
                                        receipt?.roomUsage?.usageType
                                    )}
                                </span>
                                <span>{roomBasePrice.toFixed(2)} AZN</span>
                            </div>
                        </div>

                        {/* Orders */}
                        {receipt?.orders && receipt.orders.length > 0 && (
                            <>
                                <div className="border-t border-dashed border-gray-400 my-4"></div>
                                <div className="mb-2">
                                    <div className="font-bold uppercase mb-1">Sifarişlər</div>
                                    {receipt.orders.map((order) => (
                                        <div key={order.id} className="mb-2">
                                            <div className="text-xs text-muted-foreground">
                                                Sifariş #{order.orderNumber}
                                            </div>
                                            {order.items.map((item) => (
                                                <div key={item.id} className="flex justify-between">
                                                    <span>{item.name} ×{item.quantity}</span>
                                                </div>
                                            ))}
                                            <div className="flex justify-between font-semibold">
                                                <span>Sifariş cəmi:</span>
                                                <span>{order.totalPrice.toFixed(2)} AZN</span>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-between font-bold mt-2 pt-2 border-t">
                                        <span>Ümumi sifariş:</span>
                                        <span>{ordersTotal.toFixed(2)} AZN</span>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Extras */}
                        {receipt?.extras && receipt.extras.length > 0 && (
                            <>
                                <div className="border-t border-dashed border-gray-400 my-4"></div>
                                <div className="mb-2">
                                    <div className="font-bold uppercase mb-1">Əlavə xidmətlər</div>
                                    {receipt.extras.map((extra) => (
                                        <div key={extra.id} className="flex justify-between">
                                            <span>
                                                {extra.title}
                                                {extra.isDamage && <span className="ml-1 text-red-600">(Zərər)</span>}
                                            </span>
                                            <span>{Number(extra.price).toFixed(2)} AZN</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between font-bold mt-2 pt-2 border-t">
                                        <span>Ümumi əlavə:</span>
                                        <span>{extrasTotal.toFixed(2)} AZN</span>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Subtotal & Discount */}
                        <div className="border-t border-dashed border-gray-400 my-4"></div>
                        <div className="mb-2">
                            <div className="flex justify-between">
                                <span>Cəmi:</span>
                                <span>{calculateSubtotal().toFixed(2)} AZN</span>
                            </div>

                            {receipt?.roomUsage?.discount > 0 && (
                                <div className="flex justify-between text-red-600">
                                    <span>İlkin endirim:</span>
                                    <span>-{receipt.roomUsage.discount.toFixed(2)} AZN</span>
                                </div>
                            )}

                            {receipt?.roomUsage?.additionalDiscount > 0 && (
                                <div className="flex justify-between text-red-600">
                                    <span>Əlavə endirim:</span>
                                    <span>-{receipt.roomUsage.additionalDiscount.toFixed(2)} AZN</span>
                                </div>
                            )}

                            {calculateTotalDiscount() > 0 && (
                                <div className="flex justify-between font-bold text-red-600 border-t pt-1 mt-1">
                                    <span>Ümumi endirim:</span>
                                    <span>-{calculateTotalDiscount().toFixed(2)} AZN</span>
                                </div>
                            )}
                        </div>


                        {/* Grand Total */}
                        <div className="border-t border-double border-gray-800 my-4"></div>
                        <div className="flex justify-between text-lg font-bold">
                            <span>YEKUN CƏMİ:</span>
                            <span>{grandTotal.toFixed(2)} AZN</span>
                        </div>

                        {/* Payment Info */}
                        {receipt?.roomUsage?.isClosed && (
                            <>
                                <div className="border-t border-dashed border-gray-400 my-4"></div>
                                <div className="mb-3">
                                    <div className="flex justify-between">
                                        <span>Ödəniş növü:</span>
                                        <span className="font-bold">
                                            {receipt.roomUsage.paymentType === PaymentType.CASH ? 'Nağd' : 'Kartla'}
                                        </span>
                                    </div>
                                    {receipt.roomUsage.paidAt && (
                                        <div className="flex justify-between">
                                            <span>Ödəniş tarixi:</span>
                                            <span>{formatDateTime(receipt.roomUsage.paidAt)}</span>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Footer */}
                        <div className="text-center mt-6 text-xs border-t pt-4">
                            <div className="font-semibold">Təşəkkür edirik!</div>
                            <div className="text-muted-foreground">Yenidən gözləyirik</div>
                        </div>
                    </div>
                </div>

                <Button
                    size="sm"
                    onClick={() => reactToPrintFn()}
                    className="gap-2 fixed bottom-4 left-1/2 -translate-x-1/2 no-print"
                >
                    <Printer className="h-5 w-5" />
                    Çap et
                </Button>
            </div>
        </>
    );
}