// components/RoomUsageActions.tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  UserPlus,
  Package,
  DoorOpen,
  Receipt as ReceiptIcon
} from "lucide-react"
import type { IRoomUsageResponse } from "@/models/room-usage"
import { useState } from "react"
import { RoomUsageDialog } from "./RoomUsageDialog"
import { DeleteRoomUsageDialog } from "./DeleteRoomUsageDialog"
import { getDecodedToken } from "@/utils/getDecodedToken"
import { UserRole } from "@/common/enums/UserRole"

interface RoomUsageActionsProps {
  roomUsage: IRoomUsageResponse
  onAddWaiter?: () => void
  onAddExtras?: () => void
  onCheckout?: () => void
  onCheckIn?: () => void
  onViewReceipt?: () => void
}

export function RoomUsageActions({
  roomUsage,
  onAddWaiter,
  onAddExtras,
  onCheckout,
  onCheckIn,
  onViewReceipt
}: RoomUsageActionsProps) {
  const tokenDecode = getDecodedToken()
  const roles = tokenDecode?.roles || []
  const isAdmin = roles.includes(UserRole.ADMIN)

  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleAction = (action: () => void) => {
    setDropdownOpen(false) // ← Dropdown-u bağla
    action() // ← Action-u icra et
  }

  return (
    <>
      <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {/* Əsas Actions */}
          {onAddWaiter && (
            <DropdownMenuItem onClick={()=>handleAction(onAddWaiter)}>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Waiter
            </DropdownMenuItem>
          )}

          {onAddExtras && (
            <DropdownMenuItem onClick={()=>handleAction(onAddExtras)}>
              <Package className="mr-2 h-4 w-4" />
              Add Extras
            </DropdownMenuItem>
          )}

          {onViewReceipt && (
            <DropdownMenuItem onClick={()=>handleAction(onViewReceipt)}>
              <ReceiptIcon className="mr-2 h-4 w-4" />
              View Receipt
            </DropdownMenuItem>
          )}

          {onCheckout && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={()=>handleAction(onCheckout)} className="text-blue-600 focus:text-blue-600">
                <DoorOpen className="mr-2 h-4 w-4" />
                Check Out
              </DropdownMenuItem>
            </>
          )}

             {onCheckIn && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={()=>handleAction(onCheckIn)} className="text-blue-600 focus:text-blue-600">
                <DoorOpen className="mr-2 h-4 w-4" />
                Check In
              </DropdownMenuItem>
            </>
          )}

          {/* Admin Actions */}
          {isAdmin && (
            <>
              <DropdownMenuSeparator />

              {!roomUsage.isClosed && (
                <DropdownMenuItem onClick={()=>handleAction(() => setShowEditDialog(true))}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
              )}

              <DropdownMenuItem
                onClick={()=>handleAction(() => setShowDeleteDialog(true))}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {!roomUsage.isClosed && (
        <RoomUsageDialog
          mode="edit"
          editData={roomUsage}
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
        />
      )}

      <DeleteRoomUsageDialog
        roomUsageId={roomUsage.id}
        roomNumber={roomUsage.room.number}
        customerName={
          roomUsage.customer
            ? `${roomUsage.customer.firstName} ${roomUsage.customer.lastName}`
            : undefined
        }
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
      />
    </>
  )
}