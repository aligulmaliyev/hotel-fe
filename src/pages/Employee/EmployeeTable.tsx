"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pencil, Trash2, Loader2 } from "lucide-react"
import {  type IEmployee } from "@/models/employee"
import { Statuses } from "@/common/enums/Statuses"

interface EmployeeTableProps {
  data: IEmployee[]
  loading?: boolean
  onEdit: (employee: IEmployee) => void
  onDelete: (id: number) => void
}

export function EmployeeTable({ data, loading = false, onEdit, onDelete }: EmployeeTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">ID</TableHead>
          <TableHead>Ad</TableHead>
          <TableHead>İstifadəçi adı</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Otel</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Əməliyyatlar</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-8">
              <Loader2 className="h-6 w-6 animate-spin mx-auto" />
            </TableCell>
          </TableRow>
        ) : data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
              İşçi tapılmadı
            </TableCell>
          </TableRow>
        ) : (
          data.map((employee) => (
            <TableRow key={employee.id}>
              <TableCell className="font-medium">{employee.id}</TableCell>
              <TableCell className="font-medium">{employee.name}</TableCell>
              <TableCell>{employee.username}</TableCell>
              <TableCell>{employee.email}</TableCell>
              <TableCell>{employee.hotelName}</TableCell>
              <TableCell>
                <Badge variant={employee.accountStatus === Statuses.ACTIVE ? "default" : "secondary"}>
                  {employee.accountStatus}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(employee)}
                    className="h-8 w-8"
                    disabled={loading}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(employee.id)}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    disabled={loading}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
