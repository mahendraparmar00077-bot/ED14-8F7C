import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ChevronRight,
  Settings,
  User as UserIcon,
  Search,
  Landmark,
  Wallet,
  Info,
} from "lucide-react";
import Link from "next/link";
import { BottomNav } from "@/components/dashboard/bottom-nav";
import { Input } from "@/components/ui/input";

export default function ProfilePage() {
  const user = {
    name: "GSU800",
    email: "gsu800@tradeplus.com",
    avatar: "/avatar.png",
  };

  const menuItems = [
    {
      icon: Wallet,
      text: "Funds",
      href: "#",
    },
    {
      icon: Settings,
      text: "App Settings",
      href: "#",
    },
    {
      icon: UserIcon,
      text: "Profile",
      href: "#",
    },
    {
      icon: Landmark,
      text: "Bank details",
      href: "#",
    },
    {
      icon: Info,
      text: "About us",
      href: "/about",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <UserIcon className="h-6 w-6" />
          <h1 className="text-xl font-bold">{user.name}</h1>
        </div>
      </header>
      <main className="flex-1 flex-col bg-background p-4 pt-0">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>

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
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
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
      <BottomNav />
    </div>
  );
}
