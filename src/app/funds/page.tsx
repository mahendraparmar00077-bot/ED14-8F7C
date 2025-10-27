'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Wallet, CreditCard } from "lucide-react";
import Link from "next/link";
import { useDoc, useFirestore, useMemoFirebase, useUser, updateDocumentNonBlocking } from "@/firebase";
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [addAmount, setAddAmount] = useState('');
    const [upiId, setUpiId] = useState('');
    const [withdrawAmount, setWithdrawAmount] = useState('');

    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);

    const handleAddFunds = () => {
        const amount = parseFloat(addAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a positive number." });
            return;
        }
        if (!upiId) {
            toast({ variant: "destructive", title: "UPI ID Required", description: "Please enter your UPI ID." });
            return;
        }
        if (!userDocRef || !userData) return;

        const newBalance = (userData.balance || 0) + amount;
        updateDocumentNonBlocking(userDocRef, { balance: newBalance });
        toast({ title: "Funds Added", description: `${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} added successfully.` });
        setAddAmount('');
        setUpiId('');
    };

    const handleWithdrawFunds = () => {
        const amount = parseFloat(withdrawAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a positive number." });
            return;
        }
        if (!userDocRef || !userData) return;

        if (amount > userData.balance) {
            toast({ variant: "destructive", title: "Insufficient Funds", description: "You cannot withdraw more than your available balance." });
            return;
        }

        const newBalance = userData.balance - amount;
        updateDocumentNonBlocking(userDocRef, { balance: newBalance });
        toast({ title: "Funds Withdrawn", description: `${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} withdrawn successfully.`, variant: 'destructive' });
        setWithdrawAmount('');
    };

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
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Wallet className="h-6 w-6 text-primary" />
                            <span>Available Balance</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isUserLoading ? (
                            <Skeleton className="h-10 w-48" />
                        ) : (
                            <p className="text-3xl font-bold">
                                {userData?.balance?.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) ?? '₹0.00'}
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Add Funds</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="add-amount">Amount (INR)</Label>
                            <Input 
                                id="add-amount" 
                                type="number" 
                                placeholder="Enter amount to add"
                                value={addAmount}
                                onChange={(e) => setAddAmount(e.target.value)}
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="upi-id">UPI ID</Label>
                             <div className="relative flex items-center">
                                <CreditCard className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                <Input 
                                    id="upi-id" 
                                    type="text" 
                                    placeholder="yourname@bank"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className="pl-10"
                                />
                             </div>
                        </div>
                        <Button className="w-full" onClick={handleAddFunds}>Add to Account</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Withdraw Funds</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="withdraw-amount">Amount (INR)</Label>
                            <Input 
                                id="withdraw-amount" 
                                type="number" 
                                placeholder="Enter amount to withdraw"
                                value={withdrawAmount}
                                onChange={(e) => setWithdrawAmount(e.target.value)}
                            />
                        </div>
                        <Button className="w-full" variant="destructive" onClick={handleWithdrawFunds}>Withdraw from Account</Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
