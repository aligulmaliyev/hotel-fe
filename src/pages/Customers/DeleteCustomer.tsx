"use client"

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
import type { ICustomerListResponse } from "@/models/customer"
import { useCustomersStore } from "@/store/useCustomersStore"

interface DeleteCustomerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  customer: ICustomerListResponse
  onSuccess: () => void
}

export function DeleteCustomerDialog({ open, onOpenChange, customer, onSuccess }: DeleteCustomerDialogProps) {
  const { deleteCustomer, loading } = useCustomersStore()

  const handleDelete = async () => {
    const success = await deleteCustomer(customer.id)
    if (success) {
      onSuccess()
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Əminsiniz?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-semibold">
              {customer.firstName} {customer.lastName}
            </span>{" "}
            adlı müştərini silmək istədiyinizə əminsiniz? Bu əməliyyatı geri qaytara bilməzsiniz.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Ləğv et</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={loading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {loading ? "Silinir..." : "Sil"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
