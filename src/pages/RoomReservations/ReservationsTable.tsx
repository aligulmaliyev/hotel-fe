
import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarCheck } from "lucide-react"
import { toast } from "sonner"
import { useRoomUsageStore } from "@/store/useRoomUsageStore"
import { formatDuration } from "@/utils/formatDuration"
import { RoomUsageActions } from "./RoomUsageActions"

export function ReservationsTable() {
  const { fetchReservations, reservations, checkInReservedRoom } = useRoomUsageStore()
  const [loading, setLoading] = useState(true)

  const fetchRoomReservations = async () => {
    try {
      setLoading(true)
      await fetchReservations()
    } catch {
      toast("Failed to load reservations")
    } finally {
      setLoading(false)
    }
  }

  const handleCheckInReservedRoom = async (roomId: number) => {
    try {
      setLoading(true)
      const success = await checkInReservedRoom(roomId)
      if (success) {
        toast.success("Check-in uğurla tamamlandı")
        await fetchRoomReservations()
      }
    } catch {
      toast.error("Check-in zamanı xəta baş verdi")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRoomReservations()
  }, [])

  if (loading) {
    return (
      <Card className="p-8">
        <div className="flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading reservations...</div>
        </div>
      </Card>
    )
  }

  if (reservations.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <CalendarCheck className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No reservations</h3>
          <p className="text-muted-foreground">No upcoming reservations at the moment</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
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
            <TableHead>Reserved At</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reservations?.map((reservation) => (
            <TableRow key={reservation?.id}>
              <TableCell>
                <div className="font-medium">Room {reservation?.room.number}</div>
                <div className="text-sm text-muted-foreground">Floor {reservation?.room.floor}</div>
              </TableCell>
              <TableCell>
                <div className="font-medium">
                  {reservation?.customer?.firstName} {reservation?.customer?.lastName}
                </div>
                {reservation?.customer?.phone && (
                  <div className="text-sm text-muted-foreground">{reservation?.customer?.phone}</div>
                )}
              </TableCell>
              <TableCell>
                {reservation?.source}
              </TableCell>
              <TableCell>
                <Badge variant="secondary">
                  {formatDuration(reservation.duration, reservation.durationType)}
                </Badge>
              </TableCell>
              <TableCell>${reservation?.roomPrice}</TableCell>
              <TableCell>
                {reservation?.discount > 0 ? (
                  <span className="text-green-600">${reservation?.discount}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell className="font-semibold">${reservation?.totalPrice}</TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(reservation?.createdAt).toLocaleString()}
              </TableCell>
              <TableCell>
                <RoomUsageActions roomUsage={reservation} onCheckIn={()=>{
                  handleCheckInReservedRoom(reservation?.roomId)
                }} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
