'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, FileText } from "lucide-react";
import Link from "next/link";
import { useToast } from '@/hooks/use-toast';
import { useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface UserAccount {
    balance: number;
}

export default function FundsPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();

    const [addAmount, setAddAmount] = useState('');
    const [screenshot, setScreenshot] = useState<File | null>(null);

    const companyUpiId = 'yespay.bizsbiz120902@yesbankltd';

    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(companyUpiId);
        toast({
            title: "Copied to clipboard!",
            description: "UPI ID has been copied successfully.",
        });
    };

    const handleAddFunds = () => {
        const amount = parseFloat(addAmount);
        if (isNaN(amount) || amount < 500) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Minimum deposit is ₹500." });
            return;
        }

        if (!screenshot) {
            toast({ variant: "destructive", title: "Screenshot Required", description: "Please upload a payment screenshot." });
            return;
        }

        toast({
            title: "Deposit Request Submitted",
            description: `Your request to add ${amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} is under review.`
        });

        setAddAmount('');
        setScreenshot(null);
        const fileInput = document.getElementById('screenshot') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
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

                <Tabs defaultValue="add" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="add">Add Funds</TabsTrigger>
                        <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
                    </TabsList>
                    <TabsContent value="add" className="mt-4 space-y-4">
                         <Card>
                            <CardContent className="space-y-4 text-center p-4">
                                <div className="flex justify-center">
                                    <Image src="https://picsum.photos/seed/qrcode/200/200" alt="QR Code" width={150} height={150} className="rounded-lg" data-ai-hint="QR code" />
                                </div>
                                <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
                                    <span className="flex-1 text-sm text-muted-foreground">{companyUpiId}</span>
                                    <Button variant="default" size="sm" onClick={handleCopyToClipboard}>
                                        <Copy className="h-4 w-4 mr-2" />
                                        Copy
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">Send payment to this UPI ID and upload screenshot below</p>
                                <Button variant="outline" className="w-full">Show Bank Details</Button>
                            </CardContent>
                        </Card>

                        <div className="p-4 rounded-lg border border-primary/50 bg-card">
                            <div className="flex items-center gap-2 mb-2">
                                <FileText className="h-5 w-5 text-primary" />
                                <h3 className="font-semibold text-foreground">Deposit Rules</h3>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <p className="text-muted-foreground">Minimum Deposit Amount:</p>
                                <p className="font-semibold text-foreground">₹500</p>
                            </div>
                        </div>

                        <Card>
                            <CardContent className="space-y-4 p-4">
                                <div className="space-y-2">
                                    <Label htmlFor="transaction-type">Transaction Type</Label>
                                    <Input
                                        id="transaction-type"
                                        value="Deposit"
                                        disabled
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="add-amount">Deposit Amount (INR)</Label>
                                    <Input
                                        id="add-amount"
                                        type="number"
                                        placeholder="Enter amount"
                                        value={addAmount}
                                        onChange={(e) => setAddAmount(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="screenshot">Transaction Screenshot</Label>
                                    <Input
                                        id="screenshot"
                                        type="file"
                                        onChange={(e) => setScreenshot(e.target.files ? e.target.files[0] : null)}
                                    />
                                    <p className="text-xs text-muted-foreground pt-1">Upload screenshot of payment</p>
                                </div>
                                <Button className="w-full" onClick={handleAddFunds}>Submit Deposit Request</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="withdraw">
                        <div className="text-center p-8 text-muted-foreground">
                            <p>Withdrawal functionality will be available here.</p>
                             <Link href="/withdraw" passHref>
                                <Button className="mt-4">Go to Withdraw Page</Button>
                            </Link>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}