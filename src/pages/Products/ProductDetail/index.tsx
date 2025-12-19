import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Edit,
  Package,
  Clock,
  Flame,
  Leaf,
  Star,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { useProductsStore } from "@/store/useProducts";
import { Statuses } from "@/common/enums/Statuses";
import { AVAILABILITY_OPTIONS, TEMPERATURE_OPTIONS } from "@/constants/product";

export const ProductDetail = () => {
  const { fetchProductById, product, loading } = useProductsStore();
  const params = useParams();
  const productId = Number(params.id);

  useEffect(() => {
    if (productId) fetchProductById(productId);
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3E8656] mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Məhsul yüklənir...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Məhsul tapılmadı</h2>
          <p className="text-muted-foreground mb-4">
            Bu məhsul mövcud deyil və ya silinib.
          </p>
          <Link to="/products">
            <Button>Məhsullara qayıt</Button>
          </Link>
        </div>
      </div>
    );
  }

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
              {product?.name}
            </h1>
            <p className="text-muted-foreground">Məhsul detalları</p>
          </div>
        </div>
        <Link to={`/products/manage/${product?.id}`}>
          <Button>
            <Edit className="mr-2 h-4 w-4" />
            Redaktə et
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Product Image and Basic Info */}
          <Card>
            <CardContent className="p-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
                    <img
                      src={product?.imageUrl}
                      alt={product?.name}
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{product?.name}</h2>
                    <p className="text-muted-foreground">
                      {product?.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        product?.status === Statuses.ACTIVE
                          ? "default"
                          : "secondary"
                      }
                    >
                      {product?.status === Statuses.ACTIVE
                        ? "Aktiv"
                        : "Aktiv deyil"}
                    </Badge>
                    <Badge variant="outline">{product?.categoryName}</Badge>
                  </div>

                  <div className="text-3xl font-bold text-primary">
                    ${Number(product?.price)?.toFixed(2)}
                  </div>

                  {/* Product Flags */}
                  <div className="flex flex-wrap gap-2">
                    {product?.isSpicy && (
                      <Badge
                        variant="destructive"
                        className="flex items-center gap-1"
                      >
                        <Flame className="h-3 w-3" />
                        Acılı
                      </Badge>
                    )}
                    {product?.isVegetarian && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-green-100 text-green-800"
                      >
                        <Leaf className="h-3 w-3" />
                        Vegetarian
                      </Badge>
                    )}
                    {product?.isVegan && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-green-200 text-green-900"
                      >
                        <Leaf className="h-3 w-3" />
                        Vegan
                      </Badge>
                    )}
                    {product?.isGlutenFree && (
                      <Badge
                        variant="secondary"
                        className="bg-[#DFF5E7] text-[#4EA36C]"
                      >
                        Gluten-free
                      </Badge>
                    )}
                    {product?.isChefRecommendation && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-yellow-100 text-yellow-800"
                      >
                        <Star className="h-3 w-3" />
                        Aşpaz tövsiyəsi
                      </Badge>
                    )}
                    {product?.isNewItem && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-purple-100 text-purple-800"
                      >
                        <Sparkles className="h-3 w-3" />
                        Yeni
                      </Badge>
                    )}
                    {product?.isPopular && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 bg-orange-100 text-orange-800"
                      >
                        <TrendingUp className="h-3 w-3" />
                        Populyar
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Details */}
          <Card>
            <CardHeader>
              <CardTitle>Məhsul Məlumatları</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ölçü:</span>
                    <span className="font-medium">
                      {product?.size || "Təyin edilməyib"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Çəki:</span>
                    <span className="font-medium">
                      {product?.weight || "Təyin edilməyib"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Kalori:</span>
                    <span className="font-medium">
                      {product?.calories
                        ? `${product?.calories} kcal`
                        : "Təyin edilməyib"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Temperatur:</span>
                    <span className="font-medium">
                      {
                        TEMPERATURE_OPTIONS.find(
                          (temp) => temp.value === product.temperature
                        )?.label
                      }
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Hazırlanma müddəti:
                    </span>
                    <span className="font-medium flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {product?.preparationTime || "Təyin edilməyib"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mövcudluq:</span>
                    <span className="font-medium">
                      {
                        AVAILABILITY_OPTIONS.find(
                          (availablity) =>
                            availablity.value == product.availability
                        )?.label
                      }
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ingredients */}
          <Card>
            <CardHeader>
              <CardTitle>Tərkib</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {product?.ingredients?.map((ingredient, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-[#E9F9EE] text-[#3E8656]"
                  >
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Addons */}
          {product?.addons.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Əlavələr</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {product?.addons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="font-medium">{addon.name}</span>
                      <Badge variant="outline" className="font-semibold">
                        +${Number(addon?.price)?.toFixed(2)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Qiymət Məlumatları</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  ${Number(product?.price).toFixed(2)}
                </div>
                <p className="text-sm text-muted-foreground">Əsas qiymət</p>
              </div>

              <Separator />

              {product?.addons.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Əlavələr ilə:</h4>
                  <div className="space-y-1 text-sm">
                    {product?.addons.map((addon) => (
                      <div key={addon.id} className="flex justify-between">
                        <span>+ {addon.name}</span>
                        <span>
                          $
                          {(
                            Number(product?.price) + Number(addon.price)
                          ).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Əməliyyatlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to={`/products/manage/${product?.id}`} className="block">
                <Button className="w-full">
                  <Edit className="mr-2 h-4 w-4" />
                  Redaktə et
                </Button>
              </Link>
              <Link to="/products" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Məhsullara qayıt
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Statistika</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status:</span>
                <Badge
                  variant={
                    product.status === Statuses.ACTIVE ? "default" : "secondary"
                  }
                >
                  {product.status === Statuses.ACTIVE ? "Aktiv" : "Aktiv deyil"}
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Kateqoriya:</span>
                <span className="font-medium">{product?.categoryName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Əlavələr:</span>
                <span className="font-medium">{product?.addons.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tərkib sayı:</span>
                <span className="font-medium">
                  {product?.ingredients?.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
