"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useAppState, Position } from "@/context/app-context";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function PositionsPage() {
  const { positions, removePosition, addOrder } = useAppState();
  const { toast } = useToast();
  const totalPnl = positions.reduce((acc, pos) => acc + pos.pnl, 0);

  const handleExit = (position: Position) => {
    // The position name is the unique ID in Firestore
    removePosition(position.name); 

    addOrder({
      type: position.type === "BUY" ? "SELL" : "BUY",
      name: position.name,
      status: "COMPLETED",
      exchange: "NSE", // Assuming NSE, might need to be dynamic
      quantity: position.quantity,
      price: position.ltp,
    });
    toast({
      title: "Position Exited",
      description: `Successfully exited your position in ${position.name}.`,
      variant: position.type === "BUY" ? "destructive" : "default",
    });
  };

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Active Trades</h1>
      </header>
      <main className="flex-1 flex-col bg-background p-4 pt-0">
        {positions.length === 0 ? (
           <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
            <Zap className="h-16 w-16" />
            <p className="text-lg">You have no active trades.</p>
            <Link href="/dashboard">
              <Button>Start Trading</Button>
            </Link>
          </div>
        ) : (
          <>
            <Card className="mb-4">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">PROFIT & LOSS</p>
                <p
                  className={cn(
                    "text-2xl font-bold",
                    totalPnl >= 0 ? "text-green-500" : "text-red-500"
                  )}
                >
                  {totalPnl >= 0 ? "▲" : "▼"} {Math.abs(totalPnl).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {positions.map((position) => (
                <Card key={position.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "px-2 py-1 text-xs font-semibold rounded",
                            position.type === "BUY"
                              ? "bg-green-500/20 text-green-500"
                              : "bg-red-500/20 text-red-500"
                          )}
                        >
                          {position.type}
                        </span>
                        <span className="text-sm text-muted-foreground">{position.quantity} LOT</span>
                      </div>
                      <p
                        className={cn(
                          "font-semibold",
                          position.pnl >= 0 ? "text-green-500" : "text-red-500"
                        )}
                      >
                         {position.pnl >= 0 ? "▲" : "▼"} {Math.abs(position.pnl).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <p className="font-semibold mb-2">{position.name}</p>
                    <div className="flex justify-between items-center text-sm mb-4">
                        <div>
                            <span className="text-muted-foreground">LTP </span>
                            <span>{position.ltp.toFixed(2)}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Avg. </span>
                            <span>{position.invested.toFixed(2)}</span>
                        </div>
                    </div>
                     <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleExit(position)}
                    >
                      Exit
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
