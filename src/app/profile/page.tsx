'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronRight,
  Info,
  Landmark,
  Settings,
  User as UserIcon,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { BottomNav } from "@/components/dashboard/bottom-nav";
import ProtectedRoute from "@/components/auth/protected-route";
import { useAuth, useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

interface UserAccount {
    balance: number;
}

export default function ProfilePage() {
  const auth = useAuth();
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
  const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);


  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push("/");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: error.message || "An unexpected error occurred.",
      });
    }
  };


  const menuItems = [
    {
      icon: Wallet,
      text: "Funds",
      href: "/funds",
    },
    {
      icon: Settings,
      text: "App Settings",
      href: "#",
    },
    {
      icon: UserIcon,
      text: "Edit Profile",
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
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <UserIcon className="h-6 w-6" />
            <h1 className="text-xl font-bold">My Account</h1>
          </div>
        </header>
        <main className="flex-1 flex-col bg-background p-4 pt-0">
          <Card className="mb-4">
              <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">MARGIN AVAILABLE</p>
                  {isUserLoading ? (
                    <Skeleton className="h-8 w-48 mt-1" />
                  ) : (
                    <p className="text-2xl font-bold">
                        {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                    </p>
                  )}
                  <div className="flex gap-2 mt-4">
                    <Link href="/withdraw" className="flex-1">
                      <Button className="w-full" variant="outline">Withdraw</Button>
                    </Link>
                     <Link href="/funds" className="flex-1">
                      <Button className="w-full">Add Funds</Button>
                    </Link>
                  </div>
              </CardContent>
          </Card>

          <Card className="overflow-hidden">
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
          <Button variant="outline" className="mt-6 w-full" onClick={handleLogout}>
            Logout
          </Button>
        </main>
        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
