'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Landmark, FileImage, Copy } from "lucide-react";
import Link from "next/link";
import { useToast } from '@/hooks/use-toast';
import { useDoc, useFirestore, useMemoFirebase, useUser, updateDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [depositAmount, setDepositAmount] = useState('');
    const [screenshot, setScreenshot] = useState<File | null>(null);

    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData } = useDoc<UserAccount>(userDocRef);

    const upiId = "yespay.bizsbiz120902@yesbankltd";

    const handleCopy = () => {
        navigator.clipboard.writeText(upiId);
        toast({
            title: "Copied!",
            description: "UPI ID copied to clipboard.",
        });
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setScreenshot(event.target.files[0]);
        }
    };

    const handleDeposit = () => {
        const amount = parseFloat(depositAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount to deposit." });
            return;
        }

        if (amount < 100) {
            toast({ variant: "destructive", title: "Minimum Deposit", description: "Minimum deposit amount is ₹100." });
            return;
        }
        
        if (!screenshot) {
            toast({ variant: "destructive", title: "Screenshot Required", description: "Please upload a screenshot of the payment." });
            return;
        }

        if (user && userData && userDocRef) {
            // In a real app, you would process the screenshot and verify the payment
            // before updating the balance. For now, we'll just show a success message.
            toast({
                title: "Deposit Request Submitted",
                description: `Your request to deposit ${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} is being processed.`
            });
            setDepositAmount('');
            setScreenshot(null);
            // Example of how you would update balance after verification:
            // const newBalance = userData.balance + amount;
            // updateDocumentNonBlocking(userDocRef, { balance: newBalance });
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
                    <CardContent className="p-4 space-y-4 text-center">
                        <div className="flex justify-center">
                             <Image src="https://picsum.photos/seed/qr-code/200/200" alt="QR Code" width={200} height={200} className="rounded-md" data-ai-hint="qr code"/>
                        </div>
                        <div className="flex items-center justify-center gap-2 p-2 rounded-md bg-muted">
                            <span className="text-muted-foreground text-sm">{upiId}</span>
                            <Button size="sm" onClick={handleCopy}><Copy className="h-4 w-4 mr-2"/>Copy</Button>
                        </div>
                        <p className="text-sm text-muted-foreground">Send payment to this UPI ID and upload screenshot below</p>
                        <Button variant="outline"><Landmark className="mr-2"/>Show Bank Details</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 space-y-2">
                        <h3 className="font-semibold flex items-center"><FileImage className="mr-2 h-5 w-5 text-primary"/>Deposit Rules</h3>
                        <div className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                             <p className="text-sm text-muted-foreground">Minimum Deposit Amount:</p>
                             <p className="font-bold">₹100</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="transaction-type">Transaction Type</Label>
                            <Input id="transaction-type" value="Deposit" readOnly disabled />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="deposit-amount">Deposit Amount (INR)</Label>
                            <Input
                                id="deposit-amount"
                                type="number"
                                placeholder="Enter amount"
                                value={depositAmount}
                                onChange={(e) => setDepositAmount(e.target.value)}
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="screenshot">Transaction Screenshot</Label>
                             <div className="flex items-center gap-2">
                                <Input
                                    id="screenshot"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                 <Label htmlFor="screenshot" className="flex-1 cursor-pointer">
                                    <div className="border rounded-md p-2 text-center text-sm text-muted-foreground hover:bg-muted/50">
                                       {screenshot ? screenshot.name : "Choose file"}
                                    </div>
                                 </Label>
                            </div>
                            <p className="text-xs text-muted-foreground text-center mt-1">Upload screenshot of payment</p>
                        </div>
                        <Button className="w-full" onClick={handleDeposit}>Deposit</Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
