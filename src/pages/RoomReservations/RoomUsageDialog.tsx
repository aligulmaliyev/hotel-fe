import type React from "react"
import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CalendarCheck, DoorOpen } from "lucide-react"
import { toast } from "sonner"
import { useRoomUsageStore } from "@/store/useRoomUsageStore"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRoomsStore } from "@/store/useRooms"
import { useCustomersStore } from "@/store/useCustomersStore"
import { CustomerCombobox } from "./CustomerCombobox"
import { RoomUsageType } from "@/common/enums/RoomUsageType"
import type { ICustomerListResponse } from "@/models/customer"
import type { IRoomUsageResponse } from "@/models/room-usage"

interface RoomUsageDialogProps {
  mode: "open" | "reserve" | "edit"
  editData?: IRoomUsageResponse
  open?: boolean
  onOpenChange?: (open: boolean) => void

}

export function RoomUsageDialog({ mode, editData, open: controlledOpen, onOpenChange }: RoomUsageDialogProps) {
  const { fetchRooms, rooms } = useRoomsStore();
  const { fetchCustomers, customers } = useCustomersStore();
  const { openRoom, reserveRoom, updateRoomUsage } = useRoomUsageStore()
  const [loading, setLoading] = useState(false)

  const [internalOpen, setInternalOpen] = useState(false)

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen
  const setOpen = onOpenChange || setInternalOpen

  const [formData, setFormData] = useState({
    roomId: editData?.room.id.toString() || "",
    usageType: editData?.usageType || RoomUsageType.DAILY,
    startTime: editData?.startTime ? new Date(editData.startTime).toISOString().slice(0, 16) : "",
    endTime: editData?.endTime ? new Date(editData.endTime).toISOString().slice(0, 16) : "",
    roomPrice: editData?.roomPrice.toString() || "",
    discount: editData?.discount?.toString() || "0",
    firstName: editData?.customer?.firstName || "",
    lastName: editData?.customer?.lastName || "",
    finCode: editData?.customer?.finCode || "",
    phone: editData?.customer?.phone || "",
    source: editData?.source || ""
  })

  const handleCustomerSelect = (customer: ICustomerListResponse) => {
    setFormData({
      ...formData,
      firstName: customer.firstName,
      lastName: customer.lastName,
      finCode: customer.finCode || '',
      phone: customer.phone || ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.roomId || !formData.roomPrice) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)

    try {
      const startTimeISO = new Date(formData.startTime ?? new Date()).toISOString();
      const endTimeISO = formData.endTime ? new Date(formData.endTime).toISOString() : undefined;

      const requestBody = {
        roomId: Number(formData.roomId),
        usageType: formData.usageType,
        startTime: startTimeISO,
        endTime: endTimeISO,
        roomPrice: Number(formData.roomPrice),
        discount: Number(formData.discount) || 0,
        firstName: formData.firstName || undefined,
        lastName: formData.lastName || undefined,
        finCode: formData.finCode || undefined,
        phone: formData.phone || undefined,
        source: formData.source || undefined,
      }

      let response;
      if (mode === "edit" && editData) {
        response = await updateRoomUsage(editData.id, requestBody)
        toast.success("Room usage updated successfully")
      } else {
        response = mode === "open" ? await openRoom(requestBody) : await reserveRoom(requestBody)
        toast.success(`Room ${mode === "open" ? "checked in" : "reserved"} successfully`)
      }

      if (response) {
        setOpen(false)
        setFormData({
          roomId: "",
          usageType: RoomUsageType.DAILY,
          startTime: "",
          endTime: "",
          roomPrice: "",
          discount: "0",
          firstName: "",
          lastName: "",
          finCode: "",
          phone: "",
          source: ""
        })
      }

    } catch (error) {
      console.log(error)
      toast.error(`Failed to ${mode} room`)
    } finally {
      setLoading(false)
    }
  }


  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)

    if (isOpen && mode === "edit" && editData) {
      setFormData({
        roomId: editData.room.id.toString(),
        usageType: editData.usageType,
        startTime: new Date(editData.startTime).toISOString().slice(0, 16),
        endTime: editData.endTime ? new Date(editData.endTime).toISOString().slice(0, 16) : "",
        roomPrice: editData.roomPrice.toString(),
        discount: editData.discount?.toString() || "0",
        firstName: editData.customer?.firstName || "",
        lastName: editData.customer?.lastName || "",
        finCode: editData.customer?.finCode || "",
        phone: editData.customer?.phone || "",
        source: editData.source || ""
      })
    }
  }
  useEffect(() => {
    fetchRooms()
    fetchCustomers()
  }, [])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {mode === "edit" ? (
          null
        ) : (
          <Button variant={mode === "open" ? "default" : "outline"}>
            {mode === "open" ? (
              <>
                <DoorOpen className="w-4 h-4 mr-2" />
                Check In
              </>
            ) : (
              <>
                <CalendarCheck className="w-4 h-4 mr-2" />
                Reserve Room
              </>
            )}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {mode === "edit" ? "Edit Room Usage" : mode === "open" ? "Check In Guest" : "Reserve Room"}
            </DialogTitle>            <DialogDescription>
              {mode === "open"
                ? "Check in a guest to a room"
                : "Reserve a room for future check-in"}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {/* Room & Price */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="roomId">Room *</Label>
                <Select
                  value={formData.roomId}
                  onValueChange={(value) => {
                    const room = rooms.find(r => r.id.toString() === value)
                    setFormData({
                      ...formData,
                      roomId: value,
                      roomPrice: room ? room.price.toString() : "",
                    })
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a room" />
                  </SelectTrigger>
                  <SelectContent>
                    {rooms.map((room) => (
                      <SelectItem key={room.id} value={room.id.toString()}>
                        Room {room.number} - Floor {room.floor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="roomPrice">Room Price *</Label>
                <Input
                  id="roomPrice"
                  type="number"
                  step="0.01"
                  value={formData.roomPrice}
                  onChange={(e) => setFormData({ ...formData, roomPrice: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Mənbə</Label>
                <Input value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })} />
              </div>
            </div>

            {/* Usage Type & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="usageType">Usage Type *</Label>
                <Select
                  value={formData.usageType}
                  onValueChange={(value) => setFormData({ ...formData, usageType: value as RoomUsageType })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select usage type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={RoomUsageType.HOURLY}>Hourly</SelectItem>
                    <SelectItem value={RoomUsageType.DAILY}>Daily</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="startTime">Start Time *</Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="endTime">End Time {mode === "reserve" ? "(optional)" : ""}</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                />
              </div>
            </div>

            {/* Discount */}
            <div className="grid gap-2">
              <Label htmlFor="discount">Discount</Label>
              <Input
                id="discount"
                type="number"
                step="0.01"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
              />
            </div>

            {/* Guest Info */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Guest Information (Optional)</h4>
              <CustomerCombobox customers={customers} onSelect={handleCustomerSelect} />
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                  <Input placeholder="Last Name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="FIN Code" value={formData.finCode} onChange={(e) => setFormData({ ...formData, finCode: e.target.value })} />
                  <Input placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Processing..." : mode === "edit" ? "Update" : mode === "open" ? "Check In" : "Reserve"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
