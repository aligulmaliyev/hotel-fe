import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TabsContent } from '@/components/ui/tabs'

export const LanguageTab = () => {
    return (
        <TabsContent value="language" className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Dil Tənzimləmələri</CardTitle>
                    <CardDescription>İnterfeys və məzmun dilini seçin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label>İnterfeys dili</Label>
                        <Select defaultValue="az">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="az">Azərbaycan dili</SelectItem>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="tr">Türkçe</SelectItem>
                                <SelectItem value="ru">Русский</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Vaxt zonası</Label>
                        <Select defaultValue="baku">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="baku">Bakı (GMT+4)</SelectItem>
                                <SelectItem value="istanbul">İstanbul (GMT+3)</SelectItem>
                                <SelectItem value="moscow">Moskva (GMT+3)</SelectItem>
                                <SelectItem value="london">London (GMT+0)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Tarix formatı</Label>
                        <Select defaultValue="dd.mm.yyyy">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="dd.mm.yyyy">DD.MM.YYYY</SelectItem>
                                <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                                <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    )
}
