import { DeleteButton } from "@/components/shared/DeleteButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit } from "lucide-react"
import { useCategoriesStore } from "@/store/useCategories"
import type { ICategoryResponse } from "@/models/category"
import { Statuses } from "@/common/enums/Statuses"
import ManageHotelModal from "../ManageCategoryModal"
import { useState } from "react"

export const CategoryTable = ({ categories }: { categories: ICategoryResponse[], }) => {
    const { deleteCategory } = useCategoriesStore();
    const [isEditModalToggle, setEditModalToggle] = useState(false);
    const [id, setId] = useState<number | null>(null);

    const handleDeleteCategory = async (id: number) => {
        await deleteCategory(id);
    };

    const handleEditCategory = (categoryId: number) => {
        setEditModalToggle(true);
        setId(categoryId);
    };

    return (
        <>
            {isEditModalToggle && (
                <ManageHotelModal
                    isOpen={isEditModalToggle}
                    setToggleOpen={setEditModalToggle}
                    id={id}
                    mode='edit'
                />
            )}
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead> Ad</TableHead>
                        <TableHead>Təsvir</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Əməliyyatlar</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {categories?.map((category: ICategoryResponse) => (
                        <TableRow key={category.id}>
                            <TableCell>{category.name}</TableCell>
                            <TableCell>{category.description}</TableCell>
                            <TableCell>
                                <Badge
                                    variant={
                                        category.status === Statuses.ACTIVE
                                            ? "default"
                                            : "secondary"
                                    }
                                >
                                    {category.status === Statuses.ACTIVE
                                        ? "Aktiv"
                                        : "Qeyri-aktiv"}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleEditCategory(category.id)}
                                    >
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <DeleteButton
                                        onDelete={() => handleDeleteCategory(category.id)}
                                        modalTitle="Kategoryanı silmək istəyirsiniz?"
                                        modalDescription="Bu əməliyyatı təsdiqlədikdə seçilmiş kategorya və onun bütün məlumatları sistemdən silinəcək. Bu proses geri qaytarıla bilməz."
                                    />
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}
