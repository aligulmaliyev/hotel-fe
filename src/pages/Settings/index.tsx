import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, } from "lucide-react";
// import { GeneralTab } from "./Tabs/General";
// import { NotificationsTab } from "./Tabs/Notifications";
import { BookingTab } from "./Tabs/Booking";
// import { AppearanceTab } from "./Tabs/Appearance";
// import { LanguageTab } from "./Tabs/Language";
// import { Billing } from "./Tabs/Billing";

export const Settings = () => {
  const [activeTab, setActiveTab] = useState("booking");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Tənzimləmələr
              </h1>
              <p className="text-sm text-muted-foreground">
                Hesabınızı və tərcihlərizi idarə edin
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto p-1">
            {/* <TabsTrigger
              value="general"
              className="flex items-center gap-2 py-3"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Ümumi</span>
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="flex items-center gap-2 py-3"
            >
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Bildirişlər</span>
            </TabsTrigger> */}
            <TabsTrigger
              value="booking"
              className="flex items-center gap-2 py-3"
            >
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Booking</span>
            </TabsTrigger>
            {/* <TabsTrigger
              value="appearance"
              className="flex items-center gap-2 py-3"
            >
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Görünüş</span>
            </TabsTrigger>
            <TabsTrigger
              value="language"
              className="flex items-center gap-2 py-3"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Dil</span>
            </TabsTrigger>
            <TabsTrigger
              value="billing"
              className="flex items-center gap-2 py-3"
            >
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">Ödəniş</span>
            </TabsTrigger> */}
          </TabsList>

          {/* <GeneralTab />
          <NotificationsTab /> */}
          <BookingTab />
          {/* <AppearanceTab />
          <LanguageTab />
          <Billing /> */}
        </Tabs>
      </div>
    </div>
  );
};
