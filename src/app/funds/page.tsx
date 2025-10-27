'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useToast } from '@/hooks/use-toast';
import { useDoc, useFirestore, useMemoFirebase, useUser, updateDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [depositAmount, setDepositAmount] = useState('');

    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);

    const handleDeposit = () => {
        const amount = parseFloat(depositAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount to deposit." });
            return;
        }

        if (amount < 500) {
            toast({ variant: "destructive", title: "Minimum Deposit", description: "Minimum deposit amount is ₹500." });
            return;
        }

        if (user && userData && userDocRef) {
            const newBalance = userData.balance + amount;
            updateDocumentNonBlocking(userDocRef, { balance: newBalance });
            toast({
                title: "Deposit Successful",
                description: `${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} has been added to your account.`
            });
            setDepositAmount('');
        }
    };
    
    return (
        <div className="flex flex-col">
            <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
                <Link href="/profile" passHref>
                    <Button variant="ghost" size="icon">
                        <ArrowLeft />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Deposit</h1>
            </header>

            <main className="flex-1 p-4 space-y-4">
                 <Card>
                    <CardContent className="p-4">
                       <div className="flex justify-between items-center">
                            <p className="text-sm text-muted-foreground">Available Balance</p>
                            {isUserLoading ? (
                                <Skeleton className="h-6 w-24" />
                            ) : (
                                <p className="text-lg font-bold">
                                    {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                                </p>
                            )}
                       </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="deposit-amount">Amount (INR)</Label>
                            <Input
                                id="deposit-amount"
                                type="number"
                                placeholder="Enter amount (min. ₹500)"
                                value={depositAmount}
                                onChange={(e) => setDepositAmount(e.target.value)}
                            />
                        </div>
                        <Button className="w-full" onClick={handleDeposit}>Deposit</Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
