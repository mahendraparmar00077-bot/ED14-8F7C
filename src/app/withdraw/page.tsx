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

interface UserAccount {
    balance: number;
}

export default function WithdrawPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [amount, setAmount] = useState('');
    const [upi, setUpi] = useState('');
    const [accountName, setAccountName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifsc, setIfsc] = useState('');

    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData } = useDoc<UserAccount>(userDocRef);

    const handleSubmit = () => {
        const withdrawAmount = parseFloat(amount);

        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount." });
            return;
        }

        if (!userData || withdrawAmount > userData.balance) {
            toast({ variant: "destructive", title: "Insufficient Funds", description: "You do not have enough balance to withdraw." });
            return;
        }

        if (!upi && (!accountNumber || !ifsc || !accountName)) {
             toast({ variant: "destructive", title: "Missing Information", description: "Please provide either UPI or full bank details." });
            return;
        }

        if (user && userData && userDocRef) {
            const newBalance = userData.balance - withdrawAmount;
            updateDocumentNonBlocking(userDocRef, { balance: newBalance });
            toast({
                title: "Withdrawal Request Submitted",
                description: `Your request to withdraw ${withdrawAmount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} has been submitted.`,
                variant: 'default'
            });
            // Reset form
            setAmount('');
            setUpi('');
            setAccountName('');
            setAccountNumber('');
            setIfsc('');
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
                <h1 className="text-xl font-bold">Request</h1>
            </header>

            <main className="flex-1 p-4 space-y-4">
                <Card>
                    <CardContent className="p-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="transaction-type">Transaction Type</Label>
                            <Input id="transaction-type" value="Withdraw" readOnly disabled />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="withdraw-amount">Withdraw Amount (INR)</Label>
                            <Input
                                id="withdraw-amount"
                                type="number"
                                placeholder="Enter amount to withdraw"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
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
                        <Button className="w-full" onClick={handleSubmit}>Submit</Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold">Deposit</p>
                            <p className="font-semibold text-red-500">1000</p>
                        </div>
                        <div className="flex justify-between items-center text-sm text-muted-foreground">
                            <span>12/08/2025 10:48:41</span>
                             <span>Rejected Already updated</span>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
