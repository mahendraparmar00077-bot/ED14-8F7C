'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    
    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);

    return (
        <div className="flex flex-col">
            <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
                <Link href="/profile" passHref>
                <Button variant="ghost" size="icon">
                    <ArrowLeft />
                </Button>
                </Link>
                <h1 className="text-xl font-bold">Funds</h1>
            </header>

            <main className="flex-1 p-4 space-y-4">
                 <Card className="mb-4">
                    <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Available Balance</span>
                            {isUserLoading ? (
                                <Skeleton className="h-6 w-32" />
                            ) : (
                                <span className="text-lg font-semibold">
                                    {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                    <Link href="/funds/add" passHref>
                        <Button className="w-full h-16 text-lg" variant="default">Add Funds</Button>
                    </Link>
                     <Link href="/withdraw" passHref>
                        <Button className="w-full h-16 text-lg" variant="outline">Withdraw</Button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
