"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { UserPlus, Loader2 } from "lucide-react"
import { type IEmployee, type IEmployeeRequest } from "@/models/employee"
import { Statuses } from "@/common/enums/Statuses"
import { useEmployeesStore } from "@/store/useEmployeesStore"
import { UserRole } from "@/common/enums/UserRole"
import { EmployeeForm } from "./EmployeeForm"
import { EmployeeTable } from "./EmployeeTable"

export const Employee = () => {
    const { groupedEmployees, loading, fetchGroupedEmployees, createEmployee, updateEmployee, deleteEmployee } =
        useEmployeesStore()

    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
    const [selectedEmployee, setSelectedEmployee] = useState<IEmployee | null>(null)
    const [formData, setFormData] = useState<IEmployeeRequest>({
        username: "",
        email: "",
        password: "",
        name: "",
        accountStatus: Statuses.ACTIVE,
        roles: [UserRole.WAITER],
        hotelId: 1,
    })

    useEffect(() => {
        fetchGroupedEmployees()
    }, [])

    const receptionists = groupedEmployees?.receptionists || []
    const waiters = groupedEmployees?.waiters || []

    const handleAddEmployee = async () => {
        const success = await createEmployee(formData)
        if (success) {
            await fetchGroupedEmployees()
            setIsAddDialogOpen(false)
            resetForm()
        }
    }

    const handleEditEmployee = async () => {
        if (selectedEmployee) {
            const updateData = formData.password ? formData : { ...formData, password: undefined }

            const success = await updateEmployee(selectedEmployee.id, updateData)
            if (success) {
                await fetchGroupedEmployees()
                setIsEditDialogOpen(false)
                setSelectedEmployee(null)
                resetForm()
            }
        }
    }

    const handleDeleteEmployee = async (id: number) => {
        if (confirm("Bu işçini silmək istədiyinizdən əminsiniz?")) {
            await deleteEmployee(id)
        }
    }

    const openEditDialog = (employee: IEmployee) => {
        setSelectedEmployee(employee)
        setFormData({
            username: employee.username,
            email: employee.email,
            password: "",
            name: employee.name,
            accountStatus: employee.accountStatus,
            roles: employee.roles,
            hotelId: employee.hotelId,
        })
        setIsEditDialogOpen(true)
    }

    const resetForm = () => {
        setFormData({
            username: "",
            email: "",
            password: "",
            name: "",
            accountStatus: Statuses.ACTIVE,
            roles: [UserRole.WAITER],
            hotelId: 1,
        })
    }

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto py-8 px-4 max-w-7xl">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-balance">İşçi İdarəetməsi</h1>
                        <p className="text-muted-foreground mt-2">Otel işçilərini və onların vəzifələrini idarə edin</p>
                    </div>
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button size="lg" className="gap-2" disabled={loading}>
                                <UserPlus className="h-5 w-5" />
                                İşçi əlavə et
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                            <DialogHeader>
                                <DialogTitle>Yeni işçi əlavə et</DialogTitle>
                                <DialogDescription>Yeni işçi hesabı yaradın və məlumatları daxil edin</DialogDescription>
                            </DialogHeader>
                            <EmployeeForm formData={formData} onChange={setFormData} isEditMode={false} />
                            <DialogFooter>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setIsAddDialogOpen(false)
                                        resetForm()
                                    }}
                                    disabled={loading}
                                >
                                    Ləğv et
                                </Button>
                                <Button onClick={handleAddEmployee} disabled={loading}>
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                    Əlavə et
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardHeader className="border-b">
                        <CardTitle>İşçi Kataloqu</CardTitle>
                        <CardDescription>Bütün işçiləri vəzifələrinə görə görüntüləyin və idarə edin</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Tabs defaultValue="receptionists" className="w-full">
                            <div className="border-b px-6">
                                <TabsList className="h-12 bg-transparent p-0">
                                    <TabsTrigger
                                        value="receptionists"
                                        className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 pb-3 data-[state=active]:shadow-none"
                                    >
                                        Resepsionistlər
                                        <Badge variant="secondary" className="ml-2">
                                            {receptionists.length}
                                        </Badge>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="waiters"
                                        className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 pb-3 data-[state=active]:shadow-none"
                                    >
                                        Ofisiantlar
                                        <Badge variant="secondary" className="ml-2">
                                            {waiters.length}
                                        </Badge>
                                    </TabsTrigger>
                                </TabsList>
                            </div>
                            <TabsContent value="receptionists" className="m-0">
                                <EmployeeTable
                                    data={receptionists}
                                    loading={loading}
                                    onEdit={openEditDialog}
                                    onDelete={handleDeleteEmployee}
                                />
                            </TabsContent>
                            <TabsContent value="waiters" className="m-0">
                                <EmployeeTable
                                    data={waiters}
                                    loading={loading}
                                    onEdit={openEditDialog}
                                    onDelete={handleDeleteEmployee}
                                />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>İşçini redaktə et</DialogTitle>
                            <DialogDescription>İşçi məlumatlarını və vəzifəsini yeniləyin</DialogDescription>
                        </DialogHeader>
                        <EmployeeForm formData={formData} onChange={setFormData} isEditMode={true} />
                        <DialogFooter>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setIsEditDialogOpen(false)
                                    setSelectedEmployee(null)
                                    resetForm()
                                }}
                                disabled={loading}
                            >
                                Ləğv et
                            </Button>
                            <Button onClick={handleEditEmployee} disabled={loading}>
                                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                Dəyişiklikləri yadda saxla
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}
