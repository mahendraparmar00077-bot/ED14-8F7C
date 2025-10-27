"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type WatchlistItemProps = {
  item: {
    name: string;
    expiry: string;
    price: string;
    change: string;
    changePercent: string;
    isPositive: boolean;
  };
};

function WatchlistItem({ item }: WatchlistItemProps) {
  return (
    <div className="flex items-center border-b p-2">
      <div className="flex-1">
        <p className="font-semibold">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.expiry}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="destructive" size="sm" className="w-16">
          SELL
        </Button>
        <div className="flex flex-col items-end w-28">
          <p className="font-semibold">{item.price}</p>
          <p
            className={cn(
              "text-xs",
              item.isPositive ? "text-green-500" : "text-red-500"
            )}
          >
            {item.change} ({item.changePercent})
          </p>
        </div>
        <Button
          variant="default"
          size="sm"
          className="w-16 bg-green-600 hover:bg-green-700"
        >
          BUY
        </Button>
      </div>
    </div>
  );
}

export function Watchlist() {
  const watchlistItems = [
    {
      name: "NIFTY",
      expiry: "26 Apr 2024",
      price: "22,570.35",
      change: "-272.40",
      changePercent: "-1.19%",
      isPositive: false,
    },
    {
      name: "BANKNIFTY",
      expiry: "26 Apr 2024",
      price: "48,564.55",
      change: "84.30",
      changePercent: "0.17%",
      isPositive: true,
    },
  ];

  return (
    <div className="p-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search Symbols" className="pl-10" />
        </div>
        <Button variant="outline" size="icon">
          <Trash2 className="h-5 w-5" />
        </Button>
        <Button>Add</Button>
      </div>
      <div className="mt-4">
        {watchlistItems.map((item) => (
          <WatchlistItem key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}
