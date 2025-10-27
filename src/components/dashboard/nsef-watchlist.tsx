"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

type WatchlistItemData = {
  name: string;
  expiry: string;
  price: number;
  change: number;
  changePercent: number;
  isPositive: boolean;
  initialPrice: number;
};

type WatchlistItemProps = {
  item: WatchlistItemData;
  onBuy: (name: string) => void;
  onSell: (name: string) => void;
};

function WatchlistItem({ item, onBuy, onSell }: WatchlistItemProps) {
  return (
    <div className="flex items-center border-b p-2">
      <div className="flex-1">
        <p className="font-semibold">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.expiry}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="destructive"
          size="sm"
          className="w-16"
          onClick={() => onSell(item.name)}
        >
          SELL
        </Button>
        <div className="flex flex-col items-end w-28">
          <p className="font-semibold">{item.price.toFixed(2)}</p>
          <p
            className={cn(
              "text-xs",
              item.isPositive ? "text-green-500" : "text-red-500"
            )}
          >
            {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
          </p>
        </div>
        <Button
          variant="default"
          size="sm"
          className="w-16 bg-green-600 hover:bg-green-700"
          onClick={() => onBuy(item.name)}
        >
          BUY
        </Button>
      </div>
    </div>
  );
}

const initialNseFutContracts: WatchlistItemData[] = [
  {
    name: "NIFTY FUT",
    expiry: "25 Jul 2024",
    price: 23550.1,
    change: 49.5,
    changePercent: 0.21,
    isPositive: true,
    initialPrice: 23500.6,
  },
  {
    name: "BANKNIFTY FUT",
    expiry: "25 Jul 2024",
    price: 51750.85,
    change: -150.25,
    changePercent: -0.29,
    isPositive: false,
    initialPrice: 51901.1,
  },
  {
    name: "FINNIFTY FUT",
    expiry: "30 Jul 2024",
    price: 22980.4,
    change: 25.1,
    changePercent: 0.11,
    isPositive: true,
    initialPrice: 22955.3,
  },
  {
    name: "MIDCPNIFTY FUT",
    expiry: "29 Jul 2024",
    price: 12200.6,
    change: -30.7,
    changePercent: -0.25,
    isPositive: false,
    initialPrice: 12231.3,
  },
];

export function NsefutWatchlist() {
  const { toast } = useToast();
  const [contracts, setContracts] =
    useState<WatchlistItemData[]>(initialNseFutContracts);

  useEffect(() => {
    const interval = setInterval(() => {
      setContracts((currentContracts) =>
        currentContracts.map((contract) => {
          const changeFactor = (Math.random() - 0.5) * 0.1;
          const newPrice = contract.price * (1 + changeFactor / 100);
          const change = newPrice - contract.initialPrice;
          const changePercent = (change / contract.initialPrice) * 100;
          return {
            ...contract,
            price: newPrice,
            change: change,
            changePercent: changePercent,
            isPositive: change >= 0,
          };
        })
      );
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const handleBuy = (name: string) => {
    toast({
      title: "Order Placed",
      description: `Successfully placed a BUY order for ${name}.`,
    });
  };

  const handleSell = (name: string) => {
    toast({
      title: "Order Placed",
      description: `Successfully placed a SELL order for ${name}.`,
      variant: "destructive",
    });
  };

  return (
    <div className="p-4">
      <div className="mt-4">
        {contracts.map((item) => (
          <WatchlistItem
            key={item.name}
            item={item}
            onBuy={handleBuy}
            onSell={handleSell}
          />
        ))}
      </div>
    </div>
  );
}
