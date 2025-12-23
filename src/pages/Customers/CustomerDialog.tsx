import type React from "react"

import { useState } from "react"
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
import { Plus } from "lucide-react"

interface Customer {
  id: number
  finCode?: string
  firstName: string
  lastName: string
  fatherName?: string
  phone?: string
}

interface CustomerDialogProps {
  mode: "create" | "edit"
  customer?: Customer
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onSuccess?: () => void
}

export function CustomerDialog({ mode, customer, open: controlledOpen, onOpenChange, onSuccess }: CustomerDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    finCode: customer?.finCode || "",
    firstName: customer?.firstName || "",
    lastName: customer?.lastName || "",
    fatherName: customer?.fatherName || "",
    phone: customer?.phone || "",
  })

  const isOpen = controlledOpen !== undefined ? controlledOpen : open
  const setIsOpen = onOpenChange || setOpen

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName) {
      // toast({
      //   variant: "destructive",
      //   title: "Error",
      //   description: "First name and last name are required",
      // })
      return
    }

    setLoading(true)

    try {
      const url = mode === "create" ? "/api/customers" : `/api/customers/${customer?.id}`
      const method = mode === "create" ? "POST" : "PUT"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          finCode: formData.finCode || undefined,
          firstName: formData.firstName,
          lastName: formData.lastName,
          fatherName: formData.fatherName || undefined,
          phone: formData.phone || undefined,
        }),
      })

      if (!response.ok) throw new Error("Failed to save customer")

      // toast({
      //   title: "Success",
      //   description: `Customer ${mode === "create" ? "created" : "updated"} successfully`,
      // })

      setIsOpen(false)
      setFormData({
        finCode: "",
        firstName: "",
        lastName: "",
        fatherName: "",
        phone: "",
      })

      onSuccess?.()
    } catch {
      // toast({
      //   variant: "destructive",
      //   title: "Error",
      //   description: `Failed to ${mode} customer`,
      // })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {mode === "create" && (
        <DialogTrigger asChild>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Customer
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{mode === "create" ? "Add New Customer" : "Edit Customer"}</DialogTitle>
            <DialogDescription>
              {mode === "create"
                ? "Enter customer information to add them to the system"
                : "Update customer information"}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Elvin"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Aliyev"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="fatherName">Father Name</Label>
              <Input
                id="fatherName"
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                placeholder="Rasim"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="finCode">FIN Code</Label>
              <Input
                id="finCode"
                value={formData.finCode}
                onChange={(e) => setFormData({ ...formData, finCode: e.target.value })}
                placeholder="AZE12345678"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+994501234567"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : mode === "create" ? "Create Customer" : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
