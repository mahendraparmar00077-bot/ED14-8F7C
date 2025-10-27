'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { doc } from "firebase/firestore";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface UserAccount {
    balance: number;
}

const MarginItem = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-center py-3">
        <p className="text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
    </div>
);

export default function MarginPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const userDocRef = useMemoFirebase(() => user ? doc(firestore, "users", user.uid) : null, [user, firestore]);
    const { data: userData, isLoading: isUserLoading } = useDoc<UserAccount>(userDocRef);

    const formatCurrency = (value?: number) => {
        if (value === undefined || value === null) return '₹0.00';
        return value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
    };

    const marginDetails = [
        { label: "Opening balance", value: formatCurrency(0) },
        { label: "Payin", value: formatCurrency(0) },
        { label: "Span", value: formatCurrency(0) },
        { label: "Exposure", value: formatCurrency(0) },
        { label: "Options premium", value: formatCurrency(0) },
        { label: "Delivery margin", value: formatCurrency(0) },
        { label: "Total collateral", value: formatCurrency(0) },
    ];
    
    return (
        <div className="flex flex-col">
            <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
                <Link href="/profile" passHref>
                    <Button variant="ghost" size="icon">
                        <ArrowLeft />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Margin</h1>
            </header>

            <main className="flex-1 p-4 space-y-4">
                <Card>
                    <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-center">
                            <p className="text-muted-foreground">Available margin</p>
                            {isUserLoading ? (
                                <Skeleton className="h-6 w-24" />
                            ) : (
                                <p className="font-bold text-lg">{formatCurrency(userData?.balance)}</p>
                            )}
                        </div>
                         <div className="flex justify-between items-center">
                            <p className="text-muted-foreground">Used margin</p>
                            <p className="font-medium">{formatCurrency(0)}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-0">
                         <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="px-4 py-3 text-base font-semibold">
                                    View margin details
                                </AccordionTrigger>
                                <AccordionContent className="px-4 pb-2">
                                   <div className="divide-y">
                                        {marginDetails.map(item => (
                                            <MarginItem key={item.label} label={item.label} value={item.value} />
                                        ))}
                                   </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
