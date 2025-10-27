"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

type WatchlistItemData = {
  name: string;
  expiry: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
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
          onClick={() => onBuy(item.name)}
        >
          BUY
        </Button>
      </div>
    </div>
  );
}

const initialWatchlistItems: WatchlistItemData[] = [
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

const availableStocks: WatchlistItemData[] = [
    {
      name: "RELIANCE",
      expiry: "26 Apr 2024",
      price: "2,950.15",
      change: "25.50",
      changePercent: "0.87%",
      isPositive: true,
    },
    {
        name: "TCS",
        expiry: "26 Apr 2024",
        price: "3,850.75",
        change: "-12.30",
        changePercent: "-0.32%",
        isPositive: false,
    },
    {
        name: "HDFCBANK",
        expiry: "26 Apr 2024",
        price: "1,520.40",
        change: "5.60",
        changePercent: "0.37%",
        isPositive: true,
    }
]

export function Watchlist() {
  const { toast } = useToast();
  const [watchlistItems, setWatchlistItems] = useState<WatchlistItemData[]>(initialWatchlistItems);
  const [searchTerm, setSearchTerm] = useState("");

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

  const handleAdd = () => {
    if (searchTerm) {
        const stockToAdd = availableStocks.find(stock => stock.name.toLowerCase() === searchTerm.toLowerCase());
        if(stockToAdd && !watchlistItems.some(item => item.name === stockToAdd.name)) {
            setWatchlistItems(prevItems => [...prevItems, stockToAdd]);
            setSearchTerm("");
            toast({
                title: "Stock Added",
                description: `${stockToAdd.name} has been added to your watchlist.`,
            });
        } else if (watchlistItems.some(item => item.name === stockToAdd?.name)) {
             toast({
                variant: "destructive",
                title: "Already in Watchlist",
                description: `${stockToAdd.name} is already in your watchlist.`,
            });
        }
         else {
            toast({
                variant: "destructive",
                title: "Stock not found",
                description: `Could not find stock: ${searchTerm}.`,
            });
        }
    }
  };

  const handleDeleteLast = () => {
    if (watchlistItems.length > 0) {
      const lastItem = watchlistItems[watchlistItems.length - 1];
      setWatchlistItems(prevItems => prevItems.slice(0, -1));
      toast({
        title: "Stock Removed",
        description: `${lastItem.name} has been removed from your watchlist.`,
      });
    }
  };


  return (
    <div className="p-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search Symbols (e.g. RELIANCE, TCS)" 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon" onClick={handleDeleteLast}>
          <Trash2 className="h-5 w-5" />
        </Button>
        <Button onClick={handleAdd}>Add</Button>
      </div>
      <div className="mt-4">
        {watchlistItems.map((item) => (
          <WatchlistItem key={item.name} item={item} onBuy={handleBuy} onSell={handleSell} />
        ))}
      </div>
    </div>
  );
}
