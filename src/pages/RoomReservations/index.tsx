import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RoomUsageDialog } from "./RoomUsageDialog"
import { CurrentGuestsTable } from "./CurrentGuestsTable"
import { ReservationsTable } from "./ReservationsTable"
import { ClosedGuestsTable } from "./ClosedGuestsTable"

export default function RoomReservations() {
  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold">Room Reservations</h2>
            <p className="text-muted-foreground mt-1">Manage reservations and check-ins</p>
          </div>
          <div className="flex gap-2">
            <RoomUsageDialog mode="reserve" />
            <RoomUsageDialog mode="open" />
          </div>
        </div>

        <Tabs defaultValue="current" className="space-y-4">
          <TabsList>
            <TabsTrigger value="current">Current Guests</TabsTrigger>
            <TabsTrigger value="reservations">Reservations</TabsTrigger>
            <TabsTrigger value="closed">Closed Guests</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <CurrentGuestsTable />
          </TabsContent>

          <TabsContent value="reservations">
            <ReservationsTable />
          </TabsContent>
            <TabsContent value="closed">
            <ClosedGuestsTable />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
