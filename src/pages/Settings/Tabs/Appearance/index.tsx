import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { TabsContent } from '@/components/ui/tabs'

export const AppearanceTab = () => {
    return (
        <TabsContent value="appearance" className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Görünüş Tənzimləmələri</CardTitle>
                    <CardDescription>İnterfeysin görünüşünü fərdiləşdirin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label>Tema</Label>
                        <Select defaultValue="system">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Açıq</SelectItem>
                                <SelectItem value="dark">Qaranlıq</SelectItem>
                                <SelectItem value="system">Sistem</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Şrift ölçüsü</Label>
                        <Select defaultValue="medium">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="small">Kiçik</SelectItem>
                                <SelectItem value="medium">Orta</SelectItem>
                                <SelectItem value="large">Böyük</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>Animasiyalar</Label>
                            <p className="text-sm text-muted-foreground">İnterfeys animasiyalarını aktivləşdir</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    )
}
