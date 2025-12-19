import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { useCategoriesStore } from "@/store/useCategories";
import { Statuses } from "@/common/enums/Statuses";
import ManageHotelModal from "./ManageCategoryModal";
import { CategoryTable } from "./CategoryTable";

export const Categories = () => {
  const { categories, fetchCategories } =
    useCategoriesStore();
  const [isAddModalToggle, setAddModalToggle] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredCategories = useMemo(
    () =>
      categories.filter((category) => {
        const matchesSearch =
          category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          category.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
          statusFilter === "" ? category : category.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [categories, searchTerm, statusFilter]
  );

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Kateqoriyalar
          </h1>
          <p className="text-gray-600">Məhsul kateqoriyalarını idarə edin</p>
        </div>
        <Button
          className="gap-2"
          onClick={() => setAddModalToggle(() => !isAddModalToggle)}
        >
          <Plus className="h-4 w-4" />
          Yeni Kateqoriya
        </Button>
        {isAddModalToggle && (
          <ManageHotelModal
            isOpen={isAddModalToggle}
            setToggleOpen={setAddModalToggle}
            mode='create'
          />
        )}
      </div>
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Kateqoriya adı və ya təsviri ilə axtarın..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4EA36C]"
            >
              <option value={""}>Bütün statuslar</option>
              <option value={Statuses.ACTIVE}>Aktiv</option>
              <option value={Statuses.INACTIVE}>Qeyri-aktiv</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            Kateqoriyalar Siyahısı ({filteredCategories.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryTable categories={filteredCategories} />
        </CardContent>
      </Card>
      {filteredCategories.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">Heç bir kateqoriya tapılmadı</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
