import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { Link } from "react-router";
import { useRoomsStore } from "@/store/useRooms";
import { RoomTable } from "./RoomTable";
import { getDecodedToken } from "@/utils/getDecodedToken";
import { UserRole } from "@/common/enums/UserRole";

export const Rooms = () => {
  const tokenDecode = getDecodedToken()
  const roles = tokenDecode?.roles || []

  const { rooms, fetchRooms } = useRoomsStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRooms = useMemo(
    () =>
      rooms.filter((room) => {
        const matchesSearch =
          String(room.number).includes(searchTerm.toLowerCase()) ||
          room.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
          statusFilter === "all" || room.availability === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [rooms, searchTerm, statusFilter]
  );

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Otaqlar
            </h1>
            <p className="text-gray-600">Hotel otaqlarını idarə edin</p>
          </div>
          {roles.includes(UserRole.ADMIN) && <Button asChild>
            <Link to="/rooms/0">
              <Plus className="mr-2 h-4 w-4" />
              Yeni Otaq
            </Link>
          </Button>}
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Otaq nömrəsi və ya növü ilə axtarın..."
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
                <option value="all">Bütün statuslar</option>
                <option value="available">Boş</option>
                <option value="occupied">Dolu</option>
                <option value="maintenance">Təmir</option>
                <option value="reserved">Rezerv</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="hidden md:block">
          <CardHeader>
            <CardTitle>Otaqlar Siyahısı ({filteredRooms.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <RoomTable rooms={filteredRooms} />
          </CardContent>
        </Card>
        {filteredRooms.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">Heç bir otaq tapılmadı</p>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
};
