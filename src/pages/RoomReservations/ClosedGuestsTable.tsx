
import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClipboardList, User } from "lucide-react"
import { useRoomUsageStore } from "@/store/useRoomUsageStore"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import Receipt from "./Receipt"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { formatDuration } from "@/utils/formatDuration"
import { RoomUsageActions } from "./RoomUsageActions"

export function ClosedGuestsTable() {
  const { fetchClosedUsages, closedUsages } = useRoomUsageStore()
  const [open, onOpenChange] = useState(false);
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true)

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };


  const fetchGuests = async () => {
    try {
      setLoading(true)
      await fetchClosedUsages()
    } catch (error) {
      console.error("Failed to fetch closed usages:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGuests()
  }, [])

  if (loading) {
    return (
      <Card className="p-8">
        <div className="flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading current guests...</div>
        </div>
      </Card>
    )
  }

  if (closedUsages?.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <User className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No closed guests</h3>
          <p className="text-muted-foreground">No guests are currently checked in</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent >
          <ScrollArea className="h-[80vh]">
            <Receipt id={selectedId} />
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
            <TableHead>Total Discount</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Checked In</TableHead>
            <TableHead>Checked Out</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {closedUsages?.map((guest) => (
            <TableRow key={guest?.id}>
              <TableCell>
                <div className="font-medium">Room {guest?.room?.number}</div>
                <div className="text-sm text-muted-foreground">Floor {guest?.room?.floor}</div>
              </TableCell>
              <TableCell>
                <div className="font-medium">
                  {guest?.customer?.firstName} {guest?.customer?.lastName}
                </div>
                {guest?.customer?.phone && <div className="text-sm text-muted-foreground">{guest?.customer?.phone}</div>}
              </TableCell>
              <TableCell>
                {guest?.source}
              </TableCell>
              <TableCell>
                <Badge variant="secondary">
                  {formatDuration(guest.duration, guest.durationType)}
                </Badge>
              </TableCell>
              <TableCell>₼ {guest?.roomPrice}</TableCell>
              <TableCell>
                {guest?.discount > 0 ? (
                  <span className="text-green-600">₼ {guest?.discount + guest?.additionalDiscount}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell className="font-semibold">₼ {guest?.totalPrice}</TableCell>
              <TableCell className="text-muted-foreground">{formatDateTime(guest?.startTime)}</TableCell>
              <TableCell className="text-muted-foreground">{guest?.endTime ? formatDateTime(guest.endTime) : "-"}</TableCell>
              <TableCell className="text-right gap-2 flex justify-end">
                <Button variant="outline" size="sm" onClick={() => { setSelectedId(guest?.id); onOpenChange(true); }} className="gap-2">
                  <ClipboardList className="h-5 w-5" />
                </Button>
                <RoomUsageActions roomUsage={guest} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
