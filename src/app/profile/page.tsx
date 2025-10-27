'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  ChevronDown,
  BookCopy,
  Receipt,
  KeyRound,
  FileCog,
  FileText,
  Info,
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
    name: string;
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

  const userId = user?.email?.split('@')[0].toUpperCase();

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
      icon: BookCopy,
      text: "Ledger Logs",
      href: "#",
    },
    {
      icon: Receipt,
      text: "Margin",
      href: "/margin",
    },
    {
      icon: KeyRound,
      text: "Change Password",
      href: "/change-password",
    },
    {
      icon: FileCog,
      text: "Scripts Setting",
      href: "#",
    },
    {
      icon: FileText,
      text: "Reports",
      href: "/reports",
    },
    {
      icon: Info,
      text: "About Us",
      href: "/about",
    },
  ];

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">Profile</h1>
          <ChevronDown className="h-6 w-6" />
        </header>
        <main className="flex-1 flex-col bg-background p-4 pt-0">
          <Card className="mb-4">
              <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Margin Available</p>
                  {isUserLoading ? (
                    <Skeleton className="h-8 w-32 mt-1" />
                  ) : (
                    <p className="text-3xl font-bold">
                        {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                    </p>
                  )}
                  <div className="flex gap-4 mt-4">
                    <Link href="/withdraw" className="flex-1">
                      <Button className="w-full" variant="destructive">Withdraw</Button>
                    </Link>
                     <Link href="/funds" className="flex-1">
                      <Button className="w-full">Deposit</Button>
                    </Link>
                  </div>
              </CardContent>
          </Card>
          
          <Card className="mb-4">
            <CardContent className="p-4 flex justify-between items-center">
                <div>
                    <p className="text-sm text-muted-foreground">Username</p>
                    {isUserLoading ? <Skeleton className="h-6 w-32 mt-1" /> : <p className="font-semibold">{userData?.name}</p>}
                </div>
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Userid</p>
                    {isUserLoading ? <Skeleton className="h-6 w-24 mt-1" /> : <p className="font-semibold">{userId}</p>}
                </div>
            </CardContent>
          </Card>


          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <ul className="divide-y">
                {menuItems.map((item) => (
                  <li key={item.text}>
                    <Link href={item.href}>
                      <div className="flex cursor-pointer items-center p-4 hover:bg-muted/50">
                        <item.icon className="mr-4 h-5 w-5 text-primary" />
                        <span className="text-base">{item.text}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline" className="mt-6 w-full">
                    Logout
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
                <AlertDialogDescription>
                    You will be returned to the login screen.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout}>Logout</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

        </main>
        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
