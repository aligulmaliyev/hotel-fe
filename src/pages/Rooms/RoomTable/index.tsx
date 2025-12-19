import { DeleteButton } from "@/components/shared/DeleteButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { availabilityColors, availabilityOptions } from "@/constants/room"
import type { IRoomListResponse, IRoomRequest } from "@/models/room"
import { useRoomsStore } from "@/store/useRooms"
import { Edit, Eye, QrCode } from "lucide-react"
import { Link } from "react-router"
import { QrCodeGenerator } from "../QRCode"
import { useState } from "react"
import { getDecodedToken } from "@/utils/getDecodedToken"
import { UserRole } from "@/common/enums/UserRole"

export const RoomTable = ({ rooms }: { rooms: IRoomListResponse[], }) => {
    const tokenDecode = getDecodedToken()
    const roles = tokenDecode?.roles || []

    const { deleteRoom, updateRoom, fetchRooms } = useRoomsStore();
    const [isOpenQrModal, setOpenQrModal] = useState<boolean>(false);
    const [roomId, setRoomId] = useState<number | null>(null);

    const handleDeleteRoom = async (id: number) => {
        await deleteRoom(id);
    };

    const openQrModal = (roomId: number) => {
        setRoomId(roomId);
        setOpenQrModal(true)
    }

    const handlePrepare = async (roomId: number) => {
        await updateRoom(roomId, {
            availability: "available",
        } as IRoomRequest);
        await fetchRooms();
    };

    return (
        <>
            {isOpenQrModal && <QrCodeGenerator roomId={roomId} isOpenQrModal={isOpenQrModal} setOpenQrModal={setOpenQrModal} />}

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Otaq №</TableHead>
                        <TableHead>Növü</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Qiymət</TableHead>
                        <TableHead>Tutum</TableHead>
                        <TableHead>Mərtəbə</TableHead>
                        <TableHead>Ofsiyant</TableHead>
                        <TableHead className="text-right">Əməliyyatlar</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rooms?.map((room: IRoomListResponse) => (
                        <TableRow key={room.id}>
                            <TableCell>{room.number}</TableCell>
                            <TableCell>{room.type}</TableCell>
                            <TableCell>
                                <Badge
                                    className={
                                        availabilityColors[
                                        room.availability as keyof typeof availabilityColors
                                        ]
                                    }
                                >
                                    {
                                        availabilityOptions.find(
                                            (opt) => opt.value === room.availability
                                        )?.label
                                    }
                                </Badge>
                            </TableCell>
                            <TableCell>₼{room.price}</TableCell>
                            <TableCell>{room.maxGuests} nəfər</TableCell>
                            <TableCell>{room.floor}</TableCell>
                            <TableCell> <Badge
                                variant={
                                    room.waiterName
                                        ? "default"
                                        : "secondary"
                                }
                            >
                                {room.waiterName || "Təyin edilməyib"}
                            </Badge></TableCell>

                            <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => handlePrepare(room.id)}>
                                        Hazır et
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => openQrModal(room.id)}>
                                        <QrCode className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" asChild>
                                        <Link to={`/rooms/view/${room.id}`}>
                                            <Eye className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                    {roles.includes(UserRole.ADMIN) && <><Button variant="ghost" size="sm" asChild>
                                        <Link to={`/rooms/${room.id}`}>
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                        <DeleteButton
                                            onDelete={() => handleDeleteRoom(room.id)}
                                            modalTitle="Otaqı silmək istəyirsiniz?"
                                            modalDescription="Bu əməliyyatı təsdiqlədikdə seçilmiş otaq və onun bütün məlumatları sistemdən silinəcək. Bu proses geri qaytarıla bilməz."
                                        /></>}
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}
