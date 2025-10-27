"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { FolderOpen, CheckCircle2 } from "lucide-react";
import { useAppState, Order } from "@/context/app-context";
import { formatDistanceToNow } from 'date-fns';


function formatTimestamp(timestamp: any): string {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate();
    return formatDistanceToNow(date, { addSuffix: true });
}

export default function OrdersPage() {
  const { executedOrders } = useAppState();

  const tabs = [
    { value: "open", label: "Open" },
    { value: "executed", label: "Executed" },
  ];

  // Sort orders by creation time, newest first
  const sortedOrders = [...(executedOrders || [])].sort((a, b) => {
    const timeA = a.createdAt?.toDate() || new Date(0);
    const timeB = b.createdAt?.toDate() || new Date(0);
    return timeB.getTime() - timeA.getTime();
  });

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Orders</h1>
      </header>
      <Tabs defaultValue="executed" className="w-full">
        <TabsList className="w-full justify-start rounded-none bg-transparent px-4">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="open">
          <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
            <FolderOpen className="h-16 w-16" />
            <p className="text-lg">You have no open orders.</p>
          </div>
        </TabsContent>
        <TabsContent value="executed" className="p-4 pt-2">
          {sortedOrders.length === 0 ? (
             <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
                <CheckCircle2 className="h-16 w-16" />
                <p className="text-lg">You have no executed orders.</p>
             </div>
          ) : (
            <div className="space-y-4">
              {sortedOrders.map((order: Order) => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "px-2 py-1 text-xs font-semibold rounded",
                            order.type === "BUY"
                              ? "bg-green-500/20 text-green-500"
                              : "bg-red-500/20 text-red-500"
                          )}
                        >
                          {order.type}
                        </span>
                        <p className="font-semibold">{order.name}</p>
                      </div>
                      <div className="flex items-center gap-1 text-green-500 text-xs">
                         <CheckCircle2 className="h-4 w-4" />
                         <span>{order.status}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>{order.exchange}</span>
                      <span>Qty: {order.quantity}</span>
                       <span>{formatTimestamp(order.createdAt)}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
