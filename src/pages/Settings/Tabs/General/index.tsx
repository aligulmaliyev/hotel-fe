import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { TabsContent } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'

export const GeneralTab = () => {
    return (
        <TabsContent value="general" className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Profil Məlumatları</CardTitle>
                    <CardDescription>Profil məlumatlarınızı yeniləyin və hesabınızı idarə edin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src="/user-profile-illustration.png" />
                            <AvatarFallback>AZ</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                            <Button variant="outline" size="sm">
                                Şəkil Yüklə
                            </Button>
                            <p className="text-xs text-muted-foreground">JPG, PNG və ya GIF. Maksimum 2MB.</p>
                        </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">Ad</Label>
                            <Input id="firstName" placeholder="Adınızı daxil edin" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName">Soyad</Label>
                            <Input id="lastName" placeholder="Soyadınızı daxil edin" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">E-poçt</Label>
                        <Input id="email" type="email" placeholder="email@example.com" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bio">Haqqında</Label>
                        <Textarea id="bio" placeholder="Özünüz haqqında qısa məlumat..." className="min-h-[100px]" />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    )
}
