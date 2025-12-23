"use client"

import { Statuses } from "@/common/enums/Statuses"
import { UserRole } from "@/common/enums/UserRole"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type IEmployeeRequest } from "@/models/employee"

interface EmployeeFormProps {
  formData: IEmployeeRequest
  onChange: (data: IEmployeeRequest) => void
  isEditMode?: boolean
}

export function EmployeeForm({ formData, onChange, isEditMode = false }: EmployeeFormProps) {
  return (
    <div className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Tam ad</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => onChange({ ...formData, name: e.target.value })}
          placeholder="Adınız Soyadınız"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="username">İstifadəçi adı</Label>
        <Input
          id="username"
          value={formData.username}
          onChange={(e) => onChange({ ...formData, username: e.target.value })}
          placeholder="istifadechi_adi"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => onChange({ ...formData, email: e.target.value })}
          placeholder="email@otel.com"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">{isEditMode ? "Yeni şifrə (boş buraxın dəyişmək istəməsəniz)" : "Şifrə"}</Label>
        <Input
          id="password"
          type="password"
          value={formData.password}
          onChange={(e) => onChange({ ...formData, password: e.target.value })}
          placeholder="••••••••"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="role">Vəzifə</Label>
        <Select
          value={formData.roles[0]}
          onValueChange={(value) => onChange({ ...formData, roles: [value as UserRole] })}
        >
          <SelectTrigger id="role">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={UserRole.RECEPTIONIST}>Resepsiyonist</SelectItem>
            <SelectItem value={UserRole.WAITER}>Ofisiant</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="status">Hesab statusu</Label>
        <Select
          value={formData.accountStatus}
          onValueChange={(value) => onChange({ ...formData, accountStatus: value as Statuses })}
        >
          <SelectTrigger id="status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={Statuses.ACTIVE}>Aktiv</SelectItem>
            <SelectItem value={Statuses.INACTIVE}>Qeyri-aktiv</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
