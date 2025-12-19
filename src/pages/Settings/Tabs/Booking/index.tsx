import { bookingConfigSchema, type IBookingConfigForm } from '@/common/schemas/bookingConfigSchema'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { TabsContent } from '@/components/ui/tabs'
import { useAuth } from '@/contexts/auth-context'
import { useBooking } from '@/store/useBooking'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export const BookingTab = () => {
    const { user } = useAuth();
    const { config, getConfig, upsertConfig } = useBooking();

    const { register, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } =
        useForm<IBookingConfigForm>({
            resolver: zodResolver(bookingConfigSchema),
            defaultValues: {
                bookingPropertyId: "",
                reservationsUrl: "",
                partnerId: "",
                username: "",
                password: "",
                apiToken: "",
                enabled: true,
            },
        });

    useEffect(() => {
        if (user?.hotelId) getConfig(user?.hotelId);
    }, [user?.hotelId]);

    useEffect(() => {
        if (config) {
            reset({
                bookingPropertyId: config.bookingPropertyId || "",
                reservationsUrl: config.reservationsUrl || "",
                partnerId: config.partnerId || "",
                username: config.username || "",
                password:  config.password || "",
                apiToken:  config.apiToken || "",
                enabled: config.enabled ?? true,
            });
        }
    }, [config, reset]);

    const onSubmit = async (data: IBookingConfigForm) => {
        const success = await upsertConfig(user?.hotelId as number, data);
        if (!success) return;
    };

    const enabled = watch("enabled");
    return (
        <TabsContent value='booking'>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Booking.com Konfiqurasiya</h1>
                        <p className="text-gray-600 mt-2">Bu səhifədə yalnız texniki konfiquraciónı idarə edirsiniz.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isSubmitting}
                            className="gap-2"
                        >
                            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            Yadda saxla
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Əsas məlumatlar</CardTitle>
                        <CardDescription>Booking API üçün tələb olunan konfiqurasiya</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Property ID *</Label>
                                <Input {...register("bookingPropertyId")} placeholder="Məs: 1234567" />
                                {errors.bookingPropertyId && (
                                    <p className="text-sm text-red-500">{errors.bookingPropertyId.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Reservations URL *</Label>
                                <Input
                                    {...register("reservationsUrl")}
                                    placeholder="https://provider.com/OTA_HotelResNotif?hotel_id={propertyId}"
                                    readOnly
                                />
                                {errors.reservationsUrl && (
                                    <p className="text-sm text-red-500">{errors.reservationsUrl.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Partner ID (opsional)</Label>
                                <Input {...register("partnerId")} placeholder="YOUR_PARTNER_ID" />
                            </div>

                            <div className="space-y-2">
                                <Label>API Token (opsional)</Label>
                                <Input {...register("apiToken")} placeholder="token123" />
                            </div>
                        </div>

                        <Separator />

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Username (Basic Auth)</Label>
                                <Input {...register("username")} placeholder="api-user" />
                            </div>
                            <div className="space-y-2">
                                <Label>Password (Basic Auth)</Label>
                                <Input type="password" {...register("password")} placeholder="••••••••" />
                            </div>
                            <div className="space-y-2">
                                <Label>Aktiv et</Label>
                                <div className="flex items-center gap-3">
                                    <Switch checked={enabled} onCheckedChange={(v: boolean) => setValue("enabled", v)} />
                                    <span className="text-sm text-gray-600">Bu inteqrasiyanı aktivləşdir</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
    )
}
