'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppState } from "@/context/app-context";
import { format } from "date-fns";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  const { executedOrders } = useAppState();

  const sortedOrders = [...(executedOrders || [])].sort((a, b) => {
    const timeA = a.createdAt?.toDate() || new Date(0);
    const timeB = b.createdAt?.toDate() || new Date(0);
    return timeB.getTime() - timeA.getTime();
  });

  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
        <Link href="/profile" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Reports</h1>
      </header>

      <main className="flex-1 p-4">
        <Card>
          <CardHeader>
            <CardTitle>Profit & Loss</CardTitle>
          </CardHeader>
          <CardContent>
            {sortedOrders.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Qty.</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>{order.createdAt ? format(order.createdAt.toDate(), 'dd/MM/yyyy') : '-'}</TableCell>
                      <TableCell>{order.name}</TableCell>
                      <TableCell>{order.quantity}</TableCell>
                      <TableCell className="text-right">{order.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
               <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
                <FileText className="h-16 w-16" />
                <p className="text-lg">You have no trade history to report.</p>
            </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
