import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { TabsContent } from '@/components/ui/tabs'
import { CreditCard } from 'lucide-react'

export const Billing = () => {
    return (
        <TabsContent value="billing" className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Ödəniş Məlumatları</CardTitle>
                    <CardDescription>Abunəlik və ödəniş məlumatlarınızı idarə edin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="space-y-1">
                            <p className="font-medium">Premium Plan</p>
                            <p className="text-sm text-muted-foreground">Aylıq abunəlik</p>
                        </div>
                        <div className="text-right">
                            <p className="font-medium">$9.99/ay</p>
                            <Badge variant="secondary">Aktiv</Badge>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Ödəniş üsulu</h4>
                        <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                    <CreditCard className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium">•••• •••• •••• 1234</p>
                                    <p className="text-sm text-muted-foreground">Son istifadə: 12/25</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">
                                Dəyişdir
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Button variant="outline" className="w-full bg-transparent">
                            Ödəniş tarixçəsi
                        </Button>
                        <Button variant="outline" className="w-full text-destructive hover:text-destructive bg-transparent">
                            Abunəliyi ləğv et
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
    )
}
