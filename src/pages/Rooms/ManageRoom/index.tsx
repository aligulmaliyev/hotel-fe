/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { Switch } from "@/components/ui/switch";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import type { IAvailabilityOption, IRoomRequest } from "@/models/room";
import { Controller, useForm } from "react-hook-form";
import { useRoomsStore } from "@/store/useRooms";
import { zodResolver } from "@hookform/resolvers/zod";
import { roomSchema } from "@/common/schemas/roomSchema";
import {
  availabilityOptions,
  availableAmenities,
  roomTypes,
} from "@/constants/room";
import { useEffect } from "react";
import { useAssignmentsStore } from "@/store/useAssingment";

export const ManageRoom = () => {
  const navigate = useNavigate();
  const params = useParams();
  const roomId = Number(params.id);
  const isNewRoom = roomId === 0;
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<IRoomRequest>({
    resolver: zodResolver(roomSchema),
    defaultValues: {
      amenities: [] as string[],
    },
  });

  const { loading, room, createRoom, updateRoom, fetchRoomById } =
    useRoomsStore();
  const { fetchWaiters, avialableAssignmentWaiters } = useAssignmentsStore()

  const handleRoomSubmit = async (data: IRoomRequest) => {
    if (isNewRoom) {
      const result = await createRoom(data);
      if (result) navigate("/rooms");
    } else {
      const result = await updateRoom(roomId, data);
      if (result) navigate("/rooms");
    }
  };

  const fillFormFields = async () => {
    if (!isNewRoom) {
      const response = await fetchRoomById(roomId);
      if (response) {
        Object.entries(response).forEach(([name, value]: any) => {
          if (name == "amenities") setValue(name, value);
          else setValue(name, String(value));
        });
      }
    }
  };

  const toggleAmenity = (amenityId: string) => {
    const currentAmenities = getValues("amenities") || [];
    const isSelected = currentAmenities.includes(amenityId);

    const updatedAmenities = isSelected
      ? currentAmenities.filter((id) => id !== amenityId)
      : [...currentAmenities, amenityId];

    setValue("amenities", updatedAmenities, { shouldDirty: true });
  };

  useEffect(() => {
    fillFormFields();
    fetchWaiters()
  }, []);


  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link to="/rooms">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isNewRoom
              ? "Yeni Otaq Əlavə Et"
              : `Otaq ${room?.number} Redaktə Et`}
          </h1>
          <p className="text-muted-foreground">
            {isNewRoom
              ? "Otağın məlumatlarını dəyişin"
              : "Yeni otağın məlumatlarını daxil edin"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleRoomSubmit)}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Əsas Məlumatlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="number">Otaq Nömrəsi *</Label>
                  <Input {...register("number")} placeholder="101" />
                  {errors.number && (
                    <p className="text-sm text-red-500">
                      {errors.number.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Otaq Tipi *</Label>
                  <Controller
                    name="type"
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
                          {roomTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.type && (
                    <p className="text-sm text-red-500">
                      {errors.type.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="floor">Mərtəbə *</Label>
                  <Controller
                    name="floor"
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value ? String(field.value) : ""}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Mərtəbə seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1-ci mərtəbə</SelectItem>
                          <SelectItem value="2">2-ci mərtəbə</SelectItem>
                          <SelectItem value="3">3-cü mərtəbə</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.floor && (
                    <p className="text-sm text-red-500">
                      {errors.floor.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availability">Otaq statusu</Label>
                  <Controller
                    name="availability"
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
                          {availabilityOptions.map(
                            (availability: IAvailabilityOption) => (
                              <SelectItem value={availability.value}>
                                {availability.label}
                              </SelectItem>
                            )
                          )}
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
                  <Label htmlFor="price">Qiymət (₼) *</Label>
                  <Input {...register("price")} type="number" />
                  {errors.price && (
                    <p className="text-sm text-red-500">
                      {errors.price.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxGuests">Maksimum Qonaq *</Label>
                  <Input type="number" {...register("maxGuests")} />
                  {errors.maxGuests && (
                    <p className="text-sm text-red-500">
                      {errors.maxGuests.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="size">Sahə (m²) *</Label>
                  <Input {...register("size")} />
                  {errors.size && (
                    <p className="text-sm text-red-500">
                      {errors.size.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assignedWaiter">Məsul Ofsiant</Label>
                  <Controller
                    name="assignedWaiter"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Ofsiant seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          {avialableAssignmentWaiters.map((waiter) => (
                            <SelectItem key={waiter.id} value={String(waiter.id)}>
                              {waiter.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.assignedWaiter && (
                    <p className="text-sm text-red-500">
                      {errors.assignedWaiter.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Açıqlama</Label>
                <Textarea
                  {...register("description")}
                  placeholder="Otaq haqqında qısa məlumat..."
                  rows={3}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Amenities */}
          <Card>
            <CardHeader>
              <CardTitle>Otaq İmkanları</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {availableAmenities.map((amenity) => (
                  <div
                    key={amenity.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <amenity.icon className="h-5 w-5 text-muted-foreground" />
                      <Label htmlFor={amenity.id} className="font-medium">
                        {amenity.name}
                      </Label>
                    </div>
                    <Switch
                      id={amenity.id}
                      checked={watch("amenities")?.includes(amenity.id)}
                      onCheckedChange={() => toggleAmenity(amenity.id)}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <Button type="button" variant="outline" asChild>
            <Link to="/rooms">Ləğv et</Link>
          </Button>
          <Button type="submit" disabled={loading}>
            {loading
              ? "Əlavə edilir..."
              : isNewRoom
                ? "Dəyişiklikləri Yadda Saxla"
                : "Otaq Əlavə Et"}
          </Button>
        </div>
      </form>
    </div>
  );
};
