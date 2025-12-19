import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { TabsContent } from '@/components/ui/tabs'

export const NotificationsTab = () => {
    return (
        <TabsContent value="notifications" className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Bildiriş Tənzimləmələri</CardTitle>
                    <CardDescription>Hansı bildirişləri almaq istədiyinizi seçin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>E-poçt bildirişləri</Label>
                                <p className="text-sm text-muted-foreground">Yeni mesajlar və yeniliklər haqqında bildirişlər</p>
                            </div>
                            <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Push bildirişləri</Label>
                                <p className="text-sm text-muted-foreground">Brauzer bildirişləri</p>
                            </div>
                            <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>SMS bildirişləri</Label>
                                <p className="text-sm text-muted-foreground">Vacib yeniliklər üçün SMS</p>
                            </div>
                            <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label>Marketing bildirişləri</Label>
                                <p className="text-sm text-muted-foreground">Yeni məhsul və xidmətlər haqqında</p>
                            </div>
                            <Switch />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    )
}
