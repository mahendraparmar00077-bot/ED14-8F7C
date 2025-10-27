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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [depositAmount, setDepositAmount] = useState('');
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const [upi, setUpi] = useState('');
    const [accountName, setAccountName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifsc, setIfsc] = useState('');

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

        if (user && userData) {
            const newBalance = userData.balance + amount;
            updateDocumentNonBlocking(userDocRef, { balance: newBalance });
            toast({
                title: "Deposit Successful",
                description: `${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} has been added to your account.`
            });
            setDepositAmount('');
        }
    };
    
    const handleWithdraw = () => {
        const amount = parseFloat(withdrawAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount to withdraw." });
            return;
        }

        if (userData && amount > userData.balance) {
            toast({ variant: "destructive", title: "Insufficient Funds", description: "You cannot withdraw more than your available balance." });
            return;
        }

        if (!upi || !accountName || !accountNumber || !ifsc) {
            toast({ variant: "destructive", title: "Missing Information", description: "Please fill out all bank details." });
            return;
        }

        // In a real app, this would create a 'withdrawal_request' in Firestore
        // for an admin to approve. For this demo, we just show a toast.
        toast({
            title: "Withdrawal Request Submitted",
            description: `Your request to withdraw ${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} is under review.`
        });
        
        // Reset form
        setWithdrawAmount('');
        setUpi('');
        setAccountName('');
        setAccountNumber('');
        setIfsc('');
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

                <Tabs defaultValue="add" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="add">Add Funds</TabsTrigger>
                        <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
                    </TabsList>
                    <TabsContent value="add">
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
                    </TabsContent>
                    <TabsContent value="withdraw">
                        <Card>
                             <CardContent className="p-4 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="withdraw-amount">Withdraw Amount (INR)</Label>
                                    <Input 
                                        id="withdraw-amount" 
                                        type="number" 
                                        placeholder="Enter amount to withdraw" 
                                        value={withdrawAmount}
                                        onChange={(e) => setWithdrawAmount(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="upi">UPI / Mobile Number</Label>
                                    <Input 
                                        id="upi" 
                                        placeholder="Enter UPI ID or mobile number" 
                                        value={upi}
                                        onChange={(e) => setUpi(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="account-name">Account Name</Label>
                                    <Input 
                                        id="account-name" 
                                        placeholder="Enter account holder name" 
                                        value={accountName}
                                        onChange={(e) => setAccountName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="account-number">Account Number</Label>
                                    <Input 
                                        id="account-number" 
                                        placeholder="Enter account number" 
                                        value={accountNumber}
                                        onChange={(e) => setAccountNumber(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="ifsc-code">IFSC Code</Label>
                                    <Input 
                                        id="ifsc-code" 
                                        placeholder="Enter IFSC code" 
                                        value={ifsc}
                                        onChange={(e) => setIfsc(e.target.value)}
                                    />
                                </div>
                                <Button className="w-full" onClick={handleWithdraw}>Submit Withdrawal</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}