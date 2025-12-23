import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"
import { useRoomUsageStore } from "@/store/useRoomUsageStore"
import { useState } from "react"

interface DeleteRoomUsageDialogProps {
    roomUsageId: number
    roomNumber: number
    customerName?: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
    trigger?: React.ReactNode // custom trigger
}

export function DeleteRoomUsageDialog({
    roomUsageId,
    roomNumber,
    customerName,
    open: controlledOpen,
    onOpenChange,
}: DeleteRoomUsageDialogProps) {
    const { deleteRoomUsage } = useRoomUsageStore()
    const [internalOpen, setInternalOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    // Controlled və ya uncontrolled mode
    const open = controlledOpen !== undefined ? controlledOpen : internalOpen
    const setOpen = onOpenChange || setInternalOpen

    const handleDelete = async () => {
        setLoading(true)
        try {
            await deleteRoomUsage(roomUsageId)
            toast.success("Room usage deleted successfully")
            setOpen(false) // Dialog-u bağla
        } catch (error) {
            console.error(error)
            toast.error("Failed to delete room usage")
        } finally {
            setLoading(false)
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently delete the room usage for{' '}
                        <span className="font-semibold">Room {roomNumber}</span>
                        {customerName && (
                            <>
                                {' '}({customerName})
                            </>
                        )}
                        . This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={loading}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}