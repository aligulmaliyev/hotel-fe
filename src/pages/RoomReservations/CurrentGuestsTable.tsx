import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoorOpen } from "lucide-react";
import { useRoomUsageStore } from "@/store/useRoomUsageStore";
import { Badge } from "@/components/ui/badge";
import { AddExtrasDialog } from "./AddExtrasDialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import Receipt from "./Receipt";
import { PaymentType } from "@/common/enums/PaymentType";
import { AssignWaiter } from "./AssignWaiter";
import { formatDuration } from "@/utils/formatDuration";
import { formatDateTime } from "@/utils/formatDateTime";
import { RoomUsageActions } from "./RoomUsageActions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function CurrentGuestsTable() {
  const { fetchCurrentGuests, closeRoom, currentGuests, fetchReciept, receipt } = useRoomUsageStore();
  const [openExtras, setOpenExtras] = useState(false);
  const [openAssignWaiter, setOpenAssignWaiter] = useState(false)
  const [openReceipt, setOpenReceipt] = useState(false);
  const [roomUsageId, setRoomUsageId] = useState<number | null>(null);

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedRoomUsageId, setSelectedRoomUsageId] = useState<number | null>(null);
  const [paymentType, setPaymentType] = useState<PaymentType>(PaymentType.CASH);
  const [additionalDiscount, setAdditionalDiscount] = useState<string>("");

  const selectedGuest = currentGuests.find(g => g?.id === selectedRoomUsageId);


  const calculateSubtotal = () => {
    if (!receipt) return 0;

    // Room base price (discount-suz)
    const roomBasePrice = (receipt.roomUsage?.roomPrice || 0) * (receipt.roomUsage?.duration || 0);

    // Orders total
    const ordersTotal = receipt.orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;

    // Extras total
    const extrasTotal = receipt.extras?.reduce((sum, e) => sum + e.price, 0) || 0;

    // İlkin endirim
    const initialDiscount = receipt.roomUsage?.discount || 0;

    // Ara cəm = base price + orders + extras - initial discount
    return roomBasePrice + ordersTotal + extrasTotal - initialDiscount;
  };

  const subtotal = calculateSubtotal();
  const maxDiscount = subtotal;

  const fetchGuests = async () => {
    await fetchCurrentGuests();
  };


  const openCheckoutModal = async (roomUsageId: number) => {
    setSelectedRoomUsageId(roomUsageId);
    setPaymentType(PaymentType.CASH);
    setAdditionalDiscount(""); // boş string

    await fetchReciept(roomUsageId);

    setCheckoutModalOpen(true);
  };

  const handleCheckoutConfirm = async () => {
    if (!selectedRoomUsageId) return;

    const discountValue = Number(additionalDiscount) || 0;

    // Validation
    if (discountValue > maxDiscount) {
      toast.error(`Endirim maksimum ${maxDiscount.toFixed(2)} AZN ola bilər`);
      return;
    }

    try {
      await closeRoom(selectedRoomUsageId, {
        paymentType,
        additionalDiscount: discountValue
      });
      fetchGuests();
      setOpenReceipt(true);
      setCheckoutModalOpen(false);
    } catch (error) {
      console.error("Checkout failed", error);
      toast.error("Checkout failed");
    }
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  return (
    <Card>
      {/* Add Extras Dialog */}
      {roomUsageId !== null && (
        <AddExtrasDialog
          roomUsageId={roomUsageId}
          openExtras={openExtras}
          setOpenExtras={(open) => {
            if (!open) setRoomUsageId(null);
            setOpenExtras(open);
          }}
        />
      )}

      {roomUsageId !== null && (
        <AssignWaiter
          roomUsageId={roomUsageId}
          openAssignWaiter={openAssignWaiter}
          setOpenAssignWaiter={setOpenAssignWaiter}
        />
      )}

      {/* Checkout Modal */}
      <Dialog open={checkoutModalOpen} onOpenChange={setCheckoutModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Check Out - Room {selectedGuest?.room?.number}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            {/* Subtotal göstər */}
            <div className="bg-muted p-3 rounded-lg space-y-1">
              <div className="flex justify-between text-sm">
                <span>Otaq haqqı:</span>
                <span>₼ {((receipt?.roomUsage?.roomPrice || 0) * (receipt?.roomUsage?.duration || 0)).toFixed(2)}</span>
              </div>
              {receipt?.orders && receipt.orders.length > 0 && (
                <div className="flex justify-between text-sm">
                  <span>Sifarişlər:</span>
                  <span>₼ {receipt.orders.reduce((sum, o) => sum + o.totalPrice, 0).toFixed(2)}</span>
                </div>
              )}
              {receipt?.extras && receipt.extras.length > 0 && (
                <div className="flex justify-between text-sm">
                  <span>Əlavə xidmətlər:</span>
                  <span>₼ {receipt.extras.reduce((sum, e) => sum + e.price, 0).toFixed(2)}</span>
                </div>
              )}
              {(selectedGuest?.discount ?? 0) > 0 && (
                <div className="flex justify-between text-sm text-red-600">
                  <span>İlkin endirim:</span>
                  <span>-₼ {selectedGuest!.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold border-t pt-1 mt-1">
                <span>Ara cəm:</span>
                <span>₼ {subtotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Type */}
            <div>
              <label className="font-medium">Ödəniş növü:</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="paymentType"
                    value={PaymentType.CASH}
                    checked={paymentType === PaymentType.CASH}
                    onChange={() => setPaymentType(PaymentType.CASH)}
                  />
                  Nağd
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="paymentType"
                    value={PaymentType.ONLINE}
                    checked={paymentType === PaymentType.ONLINE}
                    onChange={() => setPaymentType(PaymentType.ONLINE)}
                  />
                  Kart
                </label>
              </div>
            </div>

            {/* Additional Discount */}
            <div className="space-y-2">
              <Label>Əlavə Endirim (AZN)</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                max={maxDiscount}
                value={additionalDiscount}
                placeholder="0.00"
                onChange={(e) => {
                  const inputValue = e.target.value;

                  // Boş string-ə icazə ver (silmək üçün)
                  if (inputValue === "") {
                    setAdditionalDiscount("");
                    return;
                  }

                  const numValue = Number(inputValue);

                  // Mənfi ola bilməz
                  if (numValue < 0) {
                    return;
                  }

                  // Maksimumdan böyük ola bilməz
                  if (numValue > maxDiscount) {
                    toast.error(`Endirim maksimum ${maxDiscount.toFixed(2)} AZN ola bilər`);
                    setAdditionalDiscount(maxDiscount.toString());
                    return;
                  }

                  setAdditionalDiscount(inputValue);
                }}
                onKeyDown={(e) => {
                  // Mənfi işarələri blok et
                  if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                    e.preventDefault();
                  }
                }}
              />
              <p className="text-xs text-muted-foreground">
                Maksimum: {maxDiscount.toFixed(2)} AZN
              </p>
            </div>

            <div className="bg-primary/10 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Ödəniləcək məbləğ:</span>
                <span className="text-xl font-bold">
                  ₼ {(subtotal - Number(additionalDiscount)).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <DialogFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setCheckoutModalOpen(false)}>
              İmtina
            </Button>
            <Button
              onClick={handleCheckoutConfirm}
            >
              <DoorOpen className="w-4 h-4 mr-2" />
              Check Out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openReceipt} onOpenChange={setOpenReceipt}>
        <DialogContent >
          <ScrollArea className="h-[80vh]">
            <Receipt id={selectedRoomUsageId!} />
          </ScrollArea>

        </DialogContent>
      </Dialog>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Room</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Mənbə</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Discount</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Check In/Out</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {currentGuests.map((guest) => (
            <TableRow key={guest.id}>
              <TableCell>
                <div className="font-medium">Room {guest.room?.number}</div>
                <div className="text-sm text-muted-foreground">Floor {guest.room?.floor}</div>
              </TableCell>

              <TableCell>
                <div className="font-medium">{guest.customer?.firstName} {guest.customer?.lastName}</div>
                {guest.customer?.phone && <div className="text-sm text-muted-foreground">{guest.customer.phone}</div>}
              </TableCell>
              <TableCell>
                {guest?.source}
              </TableCell>
              <TableCell>
                <Badge variant="secondary">
                  {formatDuration(guest.duration, guest.durationType)}
                </Badge>
              </TableCell>

              <TableCell>₼ {guest.roomPrice?.toFixed(2)}</TableCell>
              <TableCell>
                {guest.discount > 0 ? (
                  <span className="text-green-600">₼ {guest.discount?.toFixed(2)}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell className="font-semibold">₼ {guest.totalPrice?.toFixed(2)}</TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">In:</span>
                    <span className="text-sm">{formatDateTime(guest.startTime)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Out:</span>
                    <span className="text-sm">{formatDateTime(guest.endTime!)}</span>
                  </div>
                </div>
              </TableCell>

              <TableCell className="text-right">
                <RoomUsageActions
                  roomUsage={guest}
                  onAddWaiter={() => {
                    setRoomUsageId(guest.id);
                    setOpenAssignWaiter(true);
                  }}
                  onAddExtras={() => {
                    setRoomUsageId(guest.id);
                    setOpenExtras(true);
                  }}
                  onCheckout={() => openCheckoutModal(guest.id)}
                  onViewReceipt={() => {
                    setSelectedRoomUsageId(guest.id);
                    setOpenReceipt(true);
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
