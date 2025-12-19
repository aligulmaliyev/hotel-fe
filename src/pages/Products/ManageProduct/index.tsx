import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowLeft,
  Save,
  Package,
  Plus,
  Upload,
  Flame,
  Leaf,
  Trash2,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import type { IAddon, IProductRequest } from "@/models/product";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "@/common/schemas/productSchema";
import { useProductsStore } from "@/store/useProducts";
import { Statuses } from "@/common/enums/Statuses";
import {
  AVAILABILITY_OPTIONS,
  defaultValues,
  TEMPERATURE_OPTIONS,
} from "@/constants/product";
import type { ICategoryResponse } from "@/models/category";
import { useCategoriesStore } from "@/store/useCategories";

export const ManageProduct = () => {
  const params = useParams();
  const productId = Number(params.id);
  const isNewProduct = productId === 0;

  const navigate = useNavigate();
  const { loading, createProduct, updateProduct, fetchProductById } =
    useProductsStore();
  const { categories, fetchCategories } = useCategoriesStore();
  const {
    setValue,
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IProductRequest>({
    resolver: zodResolver(productSchema),
    defaultValues,
  });
  const {
    fields: addons,
    remove: removeAddon,
    append: appendAddon,
  } = useFieldArray({
    control,
    name: "addons",
  });

  const {
    fields: ingredients,
    remove: removeIngredient,
    append: appendIngredient,
  } = useFieldArray({
    control,
    name: "ingredients",
  });

  const {
    fields: sizes,
    remove: removeSizes,
    append: appendSizes,
  } = useFieldArray({
    control,
    name: "sizes",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleProduct = async (data: IProductRequest) => {
    const formData = new FormData();
    const excludedKeys = ['addons', 'sizes', 'ingredients'];
    const { addons, ingredients, sizes } = Object.fromEntries(Object.entries(data).filter(([key]) => excludedKeys.includes(key))) as Record<'addons' | 'sizes' | 'ingredients', IAddon[]>

    const validatedAddons = addons
      ?.filter((addon) => addon.name?.trim() !== "")
      ?.map((addon) => ({
        name: addon.name,
        price: Number(addon.price) || 0,
      }));

    const validateSizes = sizes
      ?.filter((size) => size.name?.trim() !== "")
      ?.map((size) => ({
        name: size.name,
        price: Number(size.price) || 0,
      }));

    const validatedIngredients = ingredients
      ?.filter((ingredient) => ingredient.name?.trim() !== "")
      ?.map((ingredient) => ingredient.name);

    Object.entries(data)?.forEach(([key, value]) => {
      if (value && !excludedKeys.includes(key)) {
        if (value !== null || value !== 'null')
          formData.append(key, String(value));
      }
    });

    validatedIngredients?.forEach(ingredient => {
      formData.append("ingredients", String(ingredient));
    });

    validatedAddons?.forEach((addon, index) => {
      formData.append(`addons[${index}][name]`, String(addon.name));
      formData.append(`addons[${index}][price]`, String(addon.price));
    });

    validateSizes?.forEach((size, index) => {
      formData.append(`sizes[${index}][name]`, String(size.name));
      formData.append(`sizes[${index}][price]`, String(size.price));
    });


    if (imageFile) {  
      formData.append("image", imageFile);
    }

    let result;
    if (isNewProduct) {
      result = await createProduct(formData);
    } else {
      result = await updateProduct(productId, formData);
    }

    if (result) {
      navigate("/products");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const fillFormFields = async () => {
    if (!isNewProduct) {
      const response = await fetchProductById(productId);
      if (response) {
        const ingredients = response.ingredients?.map((ingredient) => {
          return { name: ingredient };
        });

        const productData = { ...response, ingredients };
        Object.entries(productData)?.forEach(([name, value]) =>
          setValue(name as keyof IProductRequest, value)
        );
      }
    }
  };

  useEffect(() => {
    fillFormFields();
    fetchCategories();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/products">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Geri
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {isNewProduct ? "Yeni Məhsul Əlavə Et" : "Məhsul Redaktə Et"}
            </h1>
            <p className="text-muted-foreground">
              {isNewProduct
                ? "Menyuya yeni məhsul əlavə edin"
                : "Məhsul məlumatlarını yeniləyin"}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleProduct)} className="space-y-6">
        <div className="grid gap-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="mr-2 h-5 w-5" />
                  Əsas Məlumatlar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-6 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Məhsul Adı *</Label>
                    <Input
                      placeholder="Məhsul adını daxil edin"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-sm text-red-500">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="categoryId">Kateqoriya *</Label>
                    <Controller
                      name="categoryId"
                      control={control}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value ? String(field.value) : ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Ölçü seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category: ICategoryResponse) => (
                              <SelectItem value={category.id.toString()}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.categoryId && (
                      <p className="text-sm text-red-500">
                        {errors.categoryId.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Təsvir</Label>
                    <Input
                      placeholder="Məhsul haqqında qısa məlumat"
                      {...register("description")}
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
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Status seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={Statuses.ACTIVE}>
                              Aktiv
                            </SelectItem>
                            <SelectItem value={Statuses.INACTIVE}>
                              Deaktiv
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.status && (
                      <p className="text-sm text-red-500">
                        {errors.status.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Qiymət ($) *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...register("price")}
                    />
                    {errors.price && (
                      <p className="text-sm text-red-500">
                        {errors.price.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Çəki</Label>
                    <Input placeholder="məs: 500g" {...register("weight")} />
                    {errors.weight && (
                      <p className="text-sm text-red-500">
                        {errors.weight.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="calories">Kalori</Label>
                    <Input
                      type="number"
                      placeholder="məs: 350"
                      {...register("calories")}
                    />
                    {errors.calories && (
                      <p className="text-sm text-red-500">
                        {errors.calories.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preparationTime">Hazırlanma Müddəti</Label>
                    <Input
                      placeholder="məs: 15-20 dəq"
                      {...register("preparationTime")}
                    />
                    {errors.preparationTime && (
                      <p className="text-sm text-red-500">
                        {errors.preparationTime.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-4">
                  <div className="space-y-2 col-span-1">
                    <Label htmlFor="temperature">Temperatur</Label>
                    <Controller
                      name="temperature"
                      control={control}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value ? String(field.value) : ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {TEMPERATURE_OPTIONS.map((temp) => (
                              <SelectItem value={temp.value}>
                                {temp.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.temperature && (
                      <p className="text-sm text-red-500">
                        {errors.temperature.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2 col-span-1">
                    <Label htmlFor="availability">Mövcudluq Vaxtı</Label>
                    <Controller
                      name="availability"
                      control={control}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value ? String(field.value) : ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {AVAILABILITY_OPTIONS.map((avialable) => (
                              <SelectItem value={avialable.value}>
                                {avialable.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.availability && (
                      <p className="text-sm text-red-500">
                        {errors.availability.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock sayı</Label>
                    <Input
                      placeholder="20"
                      {...register("stock")}
                    />
                    {errors.stock && (
                      <p className="text-sm text-red-500">
                        {errors.stock.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="detailedDescription">Detallı təsvir</Label>
                  <Textarea
                    placeholder="Məhsul haqqında qısa məlumat"
                    {...register("detailedDescription")}
                  />
                  {errors.detailedDescription && (
                    <p className="text-sm text-red-500">
                      {errors.detailedDescription.message}
                    </p>
                  )}
                </div>

                <div className="grid mt-12">
                  <div className="space-y-2">
                    <Label htmlFor="image">Məhsul Şəkli</Label>
                    <div className="flex items-center space-x-4">
                      <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="flex-1"
                      />
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="mr-2 h-4 w-4" />
                        Yüklə
                      </Button>
                    </div>
                    {imagePreview && (
                      <div className="mt-2">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Flame className="mr-2 h-5 w-5" />
                  Məhsul Xüsusiyyətləri
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isSpicy"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isSpicy" className="flex items-center">
                        <Flame className="mr-1 h-4 w-4 text-red-500" />
                        Acılı
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isVegetarian"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label
                        htmlFor="isVegetarian"
                        className="flex items-center"
                      >
                        <Leaf className="mr-1 h-4 w-4 text-green-500" />
                        Vegetarian
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isVegan"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isVegan" className="flex items-center">
                        <Leaf className="mr-1 h-4 w-4 text-green-600" />
                        Vegan
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isGlutenFree"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isGlutenFree">Gluten-free</Label>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isChefRecommendation"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isChefRecommendation">
                        Aşpaz tövsiyəsi
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isNewItem"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isNewItem">Yeni məhsul</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Controller
                        name="isPopular"
                        control={control}
                        render={({ field }) => (
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        )}
                      />
                      <Label htmlFor="isPopular">Populyar</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex items-center justify-between w-full">
                <CardTitle>Ölçülər</CardTitle>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => appendSizes({ name: "", price: "" })}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {sizes.map((size, index) => (
                  <div className="flex gap-2" key={size.id}>
                    <Input
                      placeholder="Məs: Böyük"
                      {...register(`sizes.${index}.name`)}
                    />
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="Qiymət"
                      {...register(`sizes.${index}.price`)}
                      className="w-24"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSizes(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-center justify-between w-full">
                <CardTitle>Əlavələr</CardTitle>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => appendAddon({ name: "", price: "" })}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {addons.map((addon, index) => (
                  <div className="flex gap-2" key={addon.id}>
                    <Input
                      placeholder="Əlavə adı (məs: Əlavə ət)"
                      {...register(`addons.${index}.name`)}
                    />
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="Qiymət"
                      {...register(`addons.${index}.price`)}
                      className="w-24"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAddon(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-center justify-between w-full">
                <CardTitle>Tərkib</CardTitle>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => appendIngredient({ name: "" })}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {ingredients.map((ingredient, index) => (
                  <div className="flex gap-2 items-center" key={ingredient.id}>
                    <Input
                      placeholder="Tərkib əlavə edin (məs: Düyü, Ət, Soğan)"
                      {...register(`ingredients.${index}.name`)}
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-[#C2ECCF]"
                      onClick={() => removeIngredient(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3 grid grid-cols-2 gap-6">
                <Link to="/products" className="block">
                  <Button variant="outline" className="w-full bg-transparent">
                    Ləğv Et
                  </Button>
                </Link>
                <Button type="submit" className="w-full" disabled={loading}>
                  <Save className="mr-2 h-4 w-4" />
                  {loading ? "Saxlanılır..." : "Məhsulu Saxla"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
};
