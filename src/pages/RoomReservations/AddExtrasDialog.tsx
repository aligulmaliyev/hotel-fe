import { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRoomUsageStore } from "@/store/useRoomUsageStore";
import type { IRoomUsageExtra } from "@/models/room-usage-extra";

interface Props {
    roomUsageId: number;
    openExtras: boolean;
    setOpenExtras: (open: boolean) => void;
}

export function AddExtrasDialog({
    roomUsageId,
    openExtras,
    setOpenExtras,
}: Props) {
    const { addExtras, fetchRoomUsageExtras, removeRoomUsageExtra } = useRoomUsageStore();

    const [loading, setLoading] = useState(false);
    const [extrasList, setExtrasList] = useState<IRoomUsageExtra[]>([]);
    const [activeTab, setActiveTab] = useState("add");

    const [extras, setExtras] = useState([
        { title: "", description: "", price: "", isDamage: false },
    ]);

    const fetchExtras = async () => {
        try {
            const data = await fetchRoomUsageExtras(roomUsageId);
            setExtrasList(data);
        } catch {
            toast.error("Extras yüklənmədi");
        }
    };

    const handleDelete = async (extraId: number) => {
        await removeRoomUsageExtra(extraId);
        fetchExtras();

    };
    useEffect(() => {
        if (openExtras) fetchExtras();
    }, [openExtras]);

    const addRow = () =>
        setExtras([
            ...extras,
            { title: "", description: "", price: "", isDamage: false },
        ]);

    const removeRow = (index: number) =>
        setExtras(extras.filter((_, i) => i !== index));

    const submit = async () => {
        if (extras.some((e) => !e.title || !e.price)) {
            toast.error("Title və price doldurulmalıdır");
            return;
        }

        setLoading(true);
        try {
            await addExtras(roomUsageId, {
                extras: extras.map((e) => ({
                    title: e.title,
                    description: e.description || undefined,
                    price: Number(e.price),
                    isDamage: e.isDamage,
                })),
            });

            toast.success("Extras əlavə olundu");
            setExtras([{ title: "", description: "", price: "", isDamage: false }]);
            setActiveTab("list");
            fetchExtras();
        } catch {
            toast.error("Xəta baş verdi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={openExtras} onOpenChange={setOpenExtras}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>Əlavə xidmətlər</DialogTitle>
                </DialogHeader>

                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid grid-cols-2 mb-4">
                        <TabsTrigger value="add">➕ Yeni əlavə</TabsTrigger>
                        <TabsTrigger value="list">📋 Bütün əlavələr</TabsTrigger>
                    </TabsList>

                    {/* TAB 1 – ADD */}
                    <TabsContent value="add" className="space-y-4">
                        {extras.map((extra, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-12 gap-2 items-center border p-3 rounded-md"
                            >
                                <Input
                                    className="col-span-3"
                                    placeholder="Title"
                                    value={extra.title}
                                    onChange={(e) => {
                                        const copy = [...extras];
                                        copy[index].title = e.target.value;
                                        setExtras(copy);
                                    }}
                                />

                                <Input
                                    className="col-span-4"
                                    placeholder="Description"
                                    value={extra.description}
                                    onChange={(e) => {
                                        const copy = [...extras];
                                        copy[index].description = e.target.value;
                                        setExtras(copy);
                                    }}
                                />

                                <Input
                                    className="col-span-2"
                                    type="number"
                                    placeholder="Price"
                                    value={extra.price}
                                    onChange={(e) => {
                                        const copy = [...extras];
                                        copy[index].price = e.target.value;
                                        setExtras(copy);
                                    }}
                                />

                                <div className="col-span-2 flex items-center gap-2">
                                    <Checkbox
                                        checked={extra.isDamage}
                                        onCheckedChange={(v) => {
                                            const copy = [...extras];
                                            copy[index].isDamage = Boolean(v);
                                            setExtras(copy);
                                        }}
                                    />
                                    <span className="text-sm">Zədə</span>
                                </div>

                                <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => removeRow(index)}
                                >
                                    <Trash className="w-4 h-4 text-red-500" />
                                </Button>
                            </div>
                        ))}

                        <Button variant="ghost" onClick={addRow}>
                            + Yeni sətir
                        </Button>
                    </TabsContent>

                    {/* TAB 2 – LIST */}
                    <TabsContent value="list">
                        <div className="border rounded-md overflow-hidden">
                            <table className="w-full text-sm">
                                <thead className="bg-muted">
                                    <tr>
                                        <th className="p-2 text-left">Title</th>
                                        <th className="p-2 text-left">Description</th>
                                        <th className="p-2 text-right">Price</th>
                                        <th className="p-2 text-center">Zədə</th>
                                        <th className="p-2 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {extrasList.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="text-center p-4 text-muted">
                                                Extra yoxdur
                                            </td>
                                        </tr>
                                    )}

                                    {extrasList.map((e) => (
                                        <tr key={e.id} className="border-t">
                                            <td className="p-2">{e.title}</td>
                                            <td className="p-2">{e.description || "-"}</td>
                                            <td className="p-2 text-right">{e.price} ₼</td>
                                            <td className="p-2 text-center">
                                                {e.isDamage ? "✅" : "—"}
                                            </td>
                                            <td className="p-2 text-center">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => handleDelete(e.id)}
                                                >
                                                    <Trash2 className="w-4 h-4 text-red-500" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </TabsContent>
                </Tabs>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpenExtras(false)}>
                        Bağla
                    </Button>

                    {activeTab === "add" && (
                        <Button onClick={submit} disabled={loading}>
                            {loading ? "Yüklənir..." : "Yadda saxla"}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
