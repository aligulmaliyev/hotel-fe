/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ICategoryRequest } from "@/models/category";
import { categorySchema } from "@/common/schemas/categorySchema";
import { useCategoriesStore } from "@/store/useCategories";
import { Statuses } from "@/common/enums/Statuses";

type ManageCategoryModalProps = {
  mode: "create" | "edit";
  id?: number | null;
  isOpen: boolean;
  setToggleOpen: (isOpen: boolean) => void;
};
const ManageHotelModal = ({
  mode,
  id,
  isOpen,
  setToggleOpen,
}: ManageCategoryModalProps) => {
  const { createCategory, updateCategory, fetchCategoryById } =
    useCategoriesStore();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
  } = useForm<ICategoryRequest>({
    resolver: zodResolver(categorySchema),
  });

  const handleManageHotel = async (data: ICategoryRequest) => {
    if (mode === "edit" && id) {
      const success = await updateCategory(id, data);
      if (success) {
        setToggleOpen(false);
      }
      return;
    } else if (mode === "create") {
      const success = await createCategory(data);
      if (success) {
        setToggleOpen(false);
      }
    }
  };

  const fetchSingleCategory = async () => {
    if (mode === "edit" && id) {
      const category = await fetchCategoryById(id);
      if (category) {
        setValue("name", category.name);
        setValue("description", category.name);
        setValue("status", category.status);
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && id) {
        fetchSingleCategory();
      } else if (mode === "create") {
        reset();
      }
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setToggleOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Yeni kategorya yarat</DialogTitle>
          <DialogDescription>
            Yeni kategorya əlavə etmək üçün aşağıdakı məlumatları doldurun
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleManageHotel)} className="space-y-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Kateqoriya Adı *</Label>
              <Input
                id="name"
                placeholder="Məsələn: Ana Yeməklər"
                {...register("name")}
              />{" "}
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Təsvir</Label>
              <Textarea
                id="description"
                placeholder="Kateqoriya haqqında qısa məlumat..."
                {...register("description")}
                rows={4}
              />
              {errors.description && (
                <p className="text-sm text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value ? String(field.value) : ""}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Status seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={Statuses.ACTIVE}>Aktiv</SelectItem>
                      <SelectItem value={Statuses.INACTIVE}>Deaktiv</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <p className="text-sm text-red-500">{errors.status.message}</p>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setToggleOpen(false)}
            >
              Ləğv et
            </Button>
            <Button type="submit">
              {mode == "create" ? "Yarat" : "Yenilə"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ManageHotelModal;
