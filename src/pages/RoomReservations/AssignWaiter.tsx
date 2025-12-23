import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { useAssignmentsStore } from '@/store/useAssingment'
import { SelectValue } from '@radix-ui/react-select'
import { useEffect, useState } from 'react'

export const AssignWaiter = ({ roomUsageId, openAssignWaiter, setOpenAssignWaiter }: { roomUsageId: number, openAssignWaiter: boolean, setOpenAssignWaiter: (open: boolean) => void }) => {
   
    const { avialableAssignmentWaiters, loading, fetchWaiters, createAssignmentForRoomUsage } = useAssignmentsStore();
    const [waiterId, setWaiterId] = useState<number | null>(null);


    const submit = async () => {
        if (!waiterId) return;
        createAssignmentForRoomUsage({ roomUsageId, waiterId });
    };

    useEffect(() => {
        fetchWaiters();
    }, []);
    return (

        <Dialog open={openAssignWaiter} onOpenChange={setOpenAssignWaiter}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>Əlavə xidmətlər</DialogTitle>
                </DialogHeader>

                <div className="space-y-2">
                    <Label htmlFor="assignedWaiter">Məsul Ofsiant</Label>

                    <Select
                        value={waiterId ? String(waiterId) : ""}
                        onValueChange={(value) => setWaiterId(Number(value))}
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
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpenAssignWaiter(false)}>
                        Bağla
                    </Button>

                    <Button onClick={submit} disabled={loading}>
                        {loading ? "Yüklənir..." : "Yadda saxla"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    )
}
