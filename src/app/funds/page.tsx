'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Landmark, FileImage, Copy, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirestore, useMemoFirebase, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp, query, where, orderBy } from 'firebase/firestore';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface Transaction {
    id: string;
    type: 'DEPOSIT' | 'WITHDRAW';
    amount: number;
    status: 'Pending' | 'Completed' | 'Rejected';
    createdAt: any; // Firestore timestamp
    rejectionReason?: string;
}

export default function FundsPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [depositAmount, setDepositAmount] = useState('');
    const [screenshot, setScreenshot] = useState<File | null>(null);

    const transactionsRef = useMemoFirebase(() => user ? collection(firestore, "users", user.uid, "transactions") : null, [user, firestore]);
    const depositQuery = useMemoFirebase(() => transactionsRef ? query(transactionsRef, where("type", "==", "DEPOSIT"), orderBy("createdAt", "desc")) : null, [transactionsRef]);
    const { data: depositHistory, isLoading: isLoadingHistory } = useCollection<Transaction>(depositQuery);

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

        if (user && transactionsRef) {
            addDocumentNonBlocking(transactionsRef, {
                type: 'DEPOSIT',
                amount: amount,
                status: 'Pending',
                createdAt: serverTimestamp(),
                // In a real app, you would upload the screenshot to Firebase Storage and save the URL.
            });
            
            toast({
                title: "Deposit Request Submitted",
                description: `Your request to deposit ${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} is being processed.`
            });
            setDepositAmount('');
            setScreenshot(null);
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
                
                <div className="mt-6">
                    <h2 className="text-lg font-semibold mb-4">Deposit History</h2>
                     {isLoadingHistory && <p>Loading history...</p>}
                     {!isLoadingHistory && depositHistory && depositHistory.length === 0 && (
                        <p className="text-muted-foreground text-center">No deposit history found.</p>
                     )}
                    <div className="space-y-4">
                        {depositHistory?.map((item) => (
                             <Card key={item.id}>
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-semibold text-lg">{item.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                                            <p className={cn(
                                                "flex items-center gap-1 text-xs font-semibold",
                                                item.status === 'Completed' && 'text-green-500',
                                                item.status === 'Pending' && 'text-yellow-500',
                                                item.status === 'Rejected' && 'text-red-500'
                                            )}>
                                                {item.status === 'Completed' && <CheckCircle2 className="h-3 w-3" />}
                                                {item.status === 'Pending' && <Clock className="h-3 w-3" />}
                                                {item.status === 'Rejected' && <AlertCircle className="h-3 w-3" />}
                                                {item.status}
                                            </p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                             {item.createdAt ? format(item.createdAt.toDate(), 'PPp') : 'Just now'}
                                        </p>
                                    </div>
                                    {item.status === 'Rejected' && item.rejectionReason && (
                                        <p className="text-xs text-red-500 bg-red-500/10 p-2 rounded-md mt-2">
                                            Reason: {item.rejectionReason}
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
