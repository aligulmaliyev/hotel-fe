import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Bed, QrCode, Wifi, Edit } from "lucide-react";
import { Link, useParams } from "react-router";
import { useRoomsStore } from "@/store/useRooms";
import type {
  AvailabilityKey,
  IAvailabilityOption,
  IRoomRequest,
} from "@/models/room";
import { availabilityColors, availabilityOptions } from "@/constants/room";
import { UserRole } from "@/common/enums/UserRole";
import { getDecodedToken } from "@/utils/getDecodedToken";

// const getOrderStatusColor = (status: string) => {
//   switch (status) {
//     case "pending":
//       return "bg-yellow-100 text-yellow-800";
//     case "preparing":
//       return "bg-[#DFF5E7] text-[#4EA36C]";
//     case "ready":
//       return "bg-green-100 text-green-800";
//     case "delivered":
//       return "bg-gray-100 text-gray-800";
//     default:
//       return "bg-gray-100 text-gray-800";
//   }
// };

// const getOrderStatusText = (status: string) => {
//   switch (status) {
//     case "pending":
//       return "Gözləyir";
//     case "preparing":
//       return "Hazırlanır";
//     case "ready":
//       return "Hazırdır";
//     case "delivered":
//       return "Çatdırıldı";
//     default:
//       return status;
//   }
// };

export const RoomDetail = () => {
  const params = useParams();
  const roomId = Number(params.id);
  const { room, fetchRoomById, updateRoom } = useRoomsStore();
  const [roomStatus, setRoomStatus] = useState<AvailabilityKey>("available");
  const tokenDecode = getDecodedToken()
  const roles = tokenDecode?.roles || []

  useEffect(() => {
    if (roomId) {
      fetchRoomById(roomId).then((data) => setRoomStatus(data!.availability));
    }
  }, [roomId]);

  const handleStatusUpdate = async () => {
    await updateRoom(roomId, {
      availability: roomStatus,
    } as IRoomRequest);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link to="/rooms">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Otaq #{room?.number}</h1>
            <p className="text-muted-foreground">
              {room?.type} • {room?.floor}-ci mərtəbə
            </p>
          </div>
        </div>
        {roles.includes(UserRole.ADMIN) && <Button asChild>
          <Link to={`/rooms/${room?.id}`}>
            <Edit className="mr-2 h-4 w-4" />
            Redaktə Et
          </Link>
        </Button>}

      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Room Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Otaq Məlumatları
              <Badge className={availabilityColors[roomStatus]}>
                {
                  availabilityOptions.find(
                    (availability) => availability.value == roomStatus
                  )?.label
                }
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Bed className="h-4 w-4 text-muted-foreground" />
              <span>
                Otaq #{room?.number} - {room?.type}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <QrCode className="h-4 w-4 text-muted-foreground" />
              <span>QR Kod: {room?.qrCode}</span>
            </div>

            <Separator />

            <div>
              <p className="font-medium text-sm mb-2">Otaq İmkanları:</p>
              <div className="flex flex-wrap gap-2">
                {room?.amenities.map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="text-xs">
                    {amenity === "wifi" && <Wifi className="h-3 w-3 mr-1" />}
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-sm">Qiymət:</p>
                <p className="text-lg font-bold">₼{room?.price}</p>
              </div>
              <div>
                <p className="font-medium text-sm">Tutum:</p>
                <p className="text-lg">{room?.maxGuests} nəfər</p>
              </div>
            </div>

            <div>
              <p className="font-medium text-sm">Sahə:</p>
              <p>{room?.size} m²</p>
            </div>

            <Separator />

            <div>
              <label className="text-sm font-medium">Otaq Statusu</label>
              <Select
                value={room?.availability}
                onValueChange={(value: AvailabilityKey) => setRoomStatus(value)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availabilityOptions.map(
                    (availability: IAvailabilityOption) => (
                      <SelectItem value={availability.value}>
                        {availability.label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              <Button onClick={handleStatusUpdate} className="w-full mt-2">
                Statusu Yenilə
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Guest Information */}
        {/* <Card>
          <CardHeader>
            <CardTitle>Qonaq Məlumatları</CardTitle>
          </CardHeader>
          <CardContent>
            {room?.guest ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{room?.guest.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{room?.guest.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {room?.guest.checkIn} - {room?.guest.checkOut}
                  </span>
                </div>

                <Separator />

                <div>
                  <p className="font-medium text-sm">Booking ID:</p>
                  <p className="text-sm text-muted-foreground">
                    {room?.guest.bookingId}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium text-sm">Böyüklər:</p>
                    <p className="text-sm text-muted-foreground">
                      {room?.guest.adults}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Uşaqlar:</p>
                    <p className="text-sm text-muted-foreground">
                      {room?.guest.children}
                    </p>
                  </div>
                </div>

                {room?.guest.specialRequests && (
                  <>
                    <Separator />
                    <div>
                      <p className="font-medium text-sm">Xüsusi İstəklər:</p>
                      <p className="text-sm text-muted-foreground">
                        {room?.guest.specialRequests}
                      </p>
                    </div>
                  </>
                )}

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  asChild
                >
                  <Link to={`/guests/${room?.guest.bookingId}`}>
                    Booking Detallarını Gör
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Bu otaqda hazırda qonaq yoxdur
                </p>
              </div>
            )}
          </CardContent>
        </Card> */}
      </div>

      {/* Order Statistics */}
      {/* <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Aktiv Sifarişlər
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#3E8656]">
              {room?.activeOrders}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Ümumi Sifarişlər
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{room?.totalOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Ümumi Xərc</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₼{room?.recentOrders.reduce((sum, order) => sum + order.total, 0)}
            </div>
          </CardContent>
        </Card>
      </div> */}
    </div>
  );
};
