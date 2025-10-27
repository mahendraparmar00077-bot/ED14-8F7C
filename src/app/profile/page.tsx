import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, Settings, Shield, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export default function ProfilePage() {
  const user = {
    name: "GSU800",
    email: "gsu800@tradeplus.com",
    avatar: "/avatar.png",
  };

  const menuItems = [
    {
      icon: Settings,
      text: "Settings",
      href: "#",
    },
    {
      icon: Shield,
      text: "Privacy & Security",
      href: "#",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <main className="flex-1 bg-background p-4">
        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/50 p-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-background">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>
                  <UserIcon className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl font-bold">{user.name}</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-4">
              <h3 className="text-lg font-semibold">Account</h3>
              <p className="text-sm text-muted-foreground">Manage your account settings</p>
            </div>
            <Separator />
            <ul className="divide-y">
              {menuItems.map((item) => (
                <li key={item.text}>
                  <Link href={item.href}>
                    <div className="flex cursor-pointer items-center justify-between p-4 hover:bg-muted/50">
                      <div className="flex items-center gap-4">
                        <item.icon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-base">{item.text}</span>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Button variant="outline" className="mt-6 w-full">
          Logout
        </Button>
      </main>
    </div>
  );
}
