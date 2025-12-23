"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ICustomerListResponse, ICustomerRequest } from "@/models/customer"
import { useCustomersStore } from "@/store/useCustomersStore"

interface EditCustomerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  customer: ICustomerListResponse
  onSuccess: () => void
}

export function EditCustomerDialog({ open, onOpenChange, customer, onSuccess }: EditCustomerDialogProps) {
  const { updateCustomer, loading } = useCustomersStore()
  const [formData, setFormData] = useState<ICustomerRequest>({
    firstName: customer.firstName,
    lastName: customer.lastName,
    fatherName: customer.fatherName,
    finCode: customer.finCode,
    phone: customer.phone,
  })

  useEffect(() => {
    setFormData({
      firstName: customer.firstName,
      lastName: customer.lastName,
      fatherName: customer.fatherName,
      finCode: customer.finCode,
      phone: customer.phone,
    })
  }, [customer])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const success = await updateCustomer(customer.id, formData)
    if (success) {
      onSuccess()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Müştəri məlumatlarını redaktə et</DialogTitle>
          <DialogDescription>Müştəri məlumatlarını yeniləyin</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-firstName">
                Ad <span className="text-destructive">*</span>
              </Label>
              <Input id="edit-firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lastName">
                Soyad <span className="text-destructive">*</span>
              </Label>
              <Input id="edit-lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-fatherName">Ata adı</Label>
              <Input id="edit-fatherName" name="fatherName" value={formData.fatherName || ""} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-finCode">FIN kod</Label>
              <Input
                id="edit-finCode"
                name="finCode"
                value={formData.finCode || ""}
                onChange={handleChange}
                maxLength={7}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-phone">Telefon</Label>
              <Input id="edit-phone" name="phone" type="tel" value={formData.phone || ""} onChange={handleChange} />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Ləğv et
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Yüklənir..." : "Yenilə"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
