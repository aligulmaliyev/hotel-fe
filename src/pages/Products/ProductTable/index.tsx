import { DeleteButton } from "@/components/shared/DeleteButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Eye } from "lucide-react"
import { Link } from "react-router"
import type { IProductListResponse } from "@/models/product"
import { AVAILABILITY_OPTIONS } from "@/constants/product"
import { Statuses } from "@/common/enums/Statuses"
import { useProductsStore } from "@/store/useProducts"

export const ProductTable = ({ products }: { products: IProductListResponse[], }) => {
    const { deleteProduct } = useProductsStore();

    const handleDeleteProduct = async (id: number) => {
        await deleteProduct(id);
    };
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead> Ad</TableHead>
                    <TableHead>Təsviri</TableHead>
                    <TableHead>Kateqorya</TableHead>
                    <TableHead>Qiymət</TableHead>
                    <TableHead>Stok</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Mövcudluq</TableHead>
                    <TableHead className="text-right">Əməliyyatlar</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {products?.map((product: IProductListResponse) => (
                    <TableRow key={product.id}>
                        <TableCell>{product.name ?? '-'}</TableCell>
                        <TableCell>{product.description ?? '-'}</TableCell>
                        <TableCell>{product.categoryName ?? '-'}</TableCell>
                        <TableCell>{product.price ?? '-'}</TableCell>
                        <TableCell>{product.stock ?? '-'}</TableCell>
                        <TableCell>
                            <Badge
                                variant={
                                    product.status === Statuses.ACTIVE
                                        ? "default"
                                        : "secondary"
                                }
                            >
                                {product.status === Statuses.ACTIVE
                                    ? "Aktiv"
                                    : "Aktiv deyil"}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            {
                                AVAILABILITY_OPTIONS.find(
                                    (availablity) =>
                                        availablity.value == product.availability
                                )?.label
                            }
                        </TableCell>
                        <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                                <Button variant="ghost" size="sm" asChild>
                                    <Link to={`/products/view/${product.id}`}>
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link to={`/products/manage/${product.id}`}>
                                        <Edit className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <DeleteButton
                                    onDelete={() => handleDeleteProduct(product.id)}
                                    modalTitle="Yeməyi silmək istəyirsiniz?"
                                    modalDescription="Bu əməliyyatı təsdiqlədikdə seçilmiş yemək və onun bütün məlumatları sistemdən silinəcək. Bu proses geri qaytarıla bilməz."
                                />
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
