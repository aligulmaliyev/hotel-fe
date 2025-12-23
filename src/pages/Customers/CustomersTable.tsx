import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"
import type { ICustomerListResponse } from "@/models/customer"

interface CustomerTableProps {
  customers: ICustomerListResponse[]
  loading: boolean
  onEdit: (customer: ICustomerListResponse) => void
  onDelete: (customer: ICustomerListResponse) => void
}

export function CustomerTable({ customers, loading, onEdit, onDelete }: CustomerTableProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Yüklənir...</div>
      </div>
    )
  }

  if (customers.length === 0) {
    return (
      <div className="border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">Müştəri tapılmadı</p>
      </div>
    )
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ad</TableHead>
            <TableHead>Soyad</TableHead>
            <TableHead>Ata adı</TableHead>
            <TableHead>FIN kod</TableHead>
            <TableHead>Telefon</TableHead>
            <TableHead>Yaradılma tarixi</TableHead>
            <TableHead className="text-right">Əməliyyatlar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell className="font-medium">{customer.firstName}</TableCell>
              <TableCell>{customer.lastName}</TableCell>
              <TableCell>{customer.fatherName || "—"}</TableCell>
              <TableCell>{customer.finCode || "—"}</TableCell>
              <TableCell>{customer.phone || "—"}</TableCell>
              <TableCell>{new Date(customer.createdAt).toLocaleDateString("az-AZ")}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(customer)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onDelete(customer)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
