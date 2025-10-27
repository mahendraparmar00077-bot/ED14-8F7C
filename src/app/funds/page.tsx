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
                <Card>
                    <CardContent className="p-6">
                        <p className="text-sm text-muted-foreground">Available Balance</p>
                        {isUserLoading ? (
                            <Skeleton className="h-8 w-32 mt-1" />
                        ) : (
                            <p className="text-2xl font-bold">
                                {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                            </p>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
