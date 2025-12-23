"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useCustomersStore } from "@/store/useCustomersStore"
import { CustomerTable } from "./CustomersTable"
import { AddCustomerDialog } from "./AddCustomer"
import { EditCustomerDialog } from "./EditCustomer"
import { DeleteCustomerDialog } from "./DeleteCustomer"
import type { ICustomerListResponse } from "@/models/customer"

export function Customers() {
  const { customers, loading, fetchCustomers } = useCustomersStore()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<ICustomerListResponse | null>(null)

  useEffect(() => {
    fetchCustomers()
  }, [fetchCustomers])

  const handleEdit = (customer: ICustomerListResponse) => {
    setSelectedCustomer(customer)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (customer: ICustomerListResponse) => {
    setSelectedCustomer(customer)
    setIsDeleteDialogOpen(true)
  }

  const handleAddSuccess = () => {
    setIsAddDialogOpen(false)
    fetchCustomers()
  }

  const handleEditSuccess = () => {
    setIsEditDialogOpen(false)
    setSelectedCustomer(null)
    fetchCustomers()
  }

  const handleDeleteSuccess = () => {
    setIsDeleteDialogOpen(false)
    setSelectedCustomer(null)
    fetchCustomers()
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Müştərilər</h1>
          <p className="text-muted-foreground mt-1">Müştəri məlumatlarını idarə edin</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Yeni Müştəri
        </Button>
      </div>

      <CustomerTable customers={customers} loading={loading} onEdit={handleEdit} onDelete={handleDelete} />

      <AddCustomerDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} onSuccess={handleAddSuccess} />

      {selectedCustomer && (
        <>
          <EditCustomerDialog
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            customer={selectedCustomer}
            onSuccess={handleEditSuccess}
          />

          <DeleteCustomerDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
            customer={selectedCustomer}
            onSuccess={handleDeleteSuccess}
          />
        </>
      )}
    </div>
  )
}
