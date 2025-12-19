import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { Link } from "react-router";
import { useProductsStore } from "@/store/useProducts";
import { Statuses } from "@/common/enums/Statuses";
import { useCategoriesStore } from "@/store/useCategories";
import type { ICategoryResponse } from "@/models/category";
import { ProductTable } from "./ProductTable";

export const Products = () => {
  const { products, fetchProducts } = useProductsStore();
  const { categories, fetchCategories } = useCategoriesStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
          categoryFilter === "all" || product.categoryName === categoryFilter;
        const matchesStatus =
          statusFilter === "all" || product.status === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
      }),
    [categoryFilter, products, searchTerm, statusFilter]
  );

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Məhsullar
          </h1>
          <p className="text-gray-600">Hotel məhsullarını idarə edin</p>
        </div>
        <Button asChild>
          <Link to="/products/manage/0">
            <Plus className="mr-2 h-4 w-4" />
            Yeni Məhsul
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Məhsul adı və ya təsviri ilə axtarın..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4EA36C]"
            >
              <option value="">Bütün kateqoriyalar</option>
              {categories.map((category: ICategoryResponse) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4EA36C]"
            >
              <option value="all">Bütün statuslar</option>
              <option value={Statuses.ACTIVE}>Aktiv</option>
              <option value={Statuses.INACTIVE}>Qeyri-aktiv</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Desktop Table */}
      <Card className="">
        <CardHeader>
          <CardTitle>Məhsullar Siyahısı ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductTable products={filteredProducts} />
        </CardContent>
      </Card>
      {filteredProducts.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">Heç bir məhsul tapılmadı</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
