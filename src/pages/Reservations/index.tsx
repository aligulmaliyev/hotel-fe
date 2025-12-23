// src/pages/BookingReservations.tsx
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useBooking } from "@/store/useBooking";
import { useAuth } from "@/contexts/auth-context";

export const Reservations = () => {
    const { user } = useAuth()
    const { reservations, fetchReservations } = useBooking();

    useEffect(() => {
        if (user?.hotelId)
            fetchReservations(user?.hotelId);
    }, [user?.hotelId]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Rezervasiyalar</h1>
            <p className="text-gray-600">Booking.com üzərindən gələn rezervasiyalar</p>

            <Card>
                <CardHeader>
                    <CardTitle>Rezervasiya siyahısı ({reservations.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Qonaq</TableHead>
                                <TableHead>Check-in</TableHead>
                                <TableHead>Check-out</TableHead>
                                <TableHead>Otaq</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Məbləğ</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reservations.map((r) => (
                                <TableRow key={r.reservationId}>
                                    <TableCell className="font-mono">{r.reservationId}</TableCell>
                                    <TableCell>{r.guestName}</TableCell>
                                    <TableCell>{r.checkIn}</TableCell>
                                    <TableCell>{r.checkOut}</TableCell>
                                    <TableCell>{r.roomType}</TableCell>
                                    <TableCell>{r.status}</TableCell>
                                    <TableCell>
                                        {r.totalPrice} {r.currency}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
