"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAppState, type WatchlistItemData } from "@/context/app-context";


type WatchlistItemProps = {
  item: WatchlistItemData;
  onBuy: (item: WatchlistItemData) => void;
  onSell: (item: WatchlistItemData) => void;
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
          onClick={() => onSell(item)}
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
          onClick={() => onBuy(item)}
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
    price: 22570.35,
    change: -272.4,
    changePercent: -1.19,
    isPositive: false,
    initialPrice: 22842.75,
    exchange: "NSE",
  },
  {
    name: "BANKNIFTY",
    expiry: "26 Apr 2024",
    price: 48564.55,
    change: 84.3,
    changePercent: 0.17,
    isPositive: true,
    initialPrice: 48480.25,
    exchange: "NSE",
  },
];

const availableStocks: WatchlistItemData[] = [
  {
    name: "RELIANCE",
    expiry: "26 Apr 2024",
    price: 2950.15,
    change: 25.5,
    changePercent: 0.87,
    isPositive: true,
    initialPrice: 2924.65,
    exchange: "NSE",
  },
  {
    name: "TCS",
    expiry: "26 Apr 2024",
    price: 3850.75,
    change: -12.3,
    changePercent: -0.32,
    isPositive: false,
    initialPrice: 3863.05,
    exchange: "NSE",
  },
  {
    name: "HDFCBANK",
    expiry: "26 Apr 2024",
    price: 1520.4,
    change: 5.6,
    changePercent: 0.37,
    isPositive: true,
    initialPrice: 1514.8,
    exchange: "NSE",
  },
];

export function Watchlist() {
  const { toast } = useToast();
  const { addOrder, addPosition, updateLtp } = useAppState();
  const [watchlistItems, setWatchlistItems] =
    useState<WatchlistItemData[]>(initialWatchlistItems);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setWatchlistItems((currentItems) =>
        currentItems.map((item) => {
          const changeFactor = (Math.random() - 0.5) * 0.2;
          const newPrice = item.price * (1 + changeFactor / 100);
          const change = newPrice - item.initialPrice;
          const changePercent = (change / item.initialPrice) * 100;
          
          return {
            ...item,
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

  useEffect(() => {
      watchlistItems.forEach(item => {
          updateLtp(item.name, item.price);
      });
  }, [watchlistItems, updateLtp]);

  const handleBuy = (item: WatchlistItemData) => {
    addOrder({
      type: "BUY",
      name: item.name,
      status: "COMPLETED",
      exchange: item.exchange,
      quantity: 1,
      price: item.price,
    });
    addPosition({
      type: "BUY",
      quantity: 1,
      name: item.name,
      pnl: 0,
      ltp: item.price,
      invested: item.price,
    });
    toast({
      title: "Order Placed",
      description: `Successfully placed a BUY order for ${item.name}.`,
    });
  };

  const handleSell = (item: WatchlistItemData) => {
    addOrder({
      type: "SELL",
      name: item.name,
      status: "COMPLETED",
      exchange: item.exchange,
      quantity: 1,
      price: item.price,
    });
    addPosition({
      type: "SELL",
      quantity: 1,
      name: item.name,
      pnl: 0,
      ltp: item.price,
      invested: item.price,
    });
    toast({
      title: "Order Placed",
      description: `Successfully placed a SELL order for ${item.name}.`,
      variant: "destructive",
    });
  };

  const handleAdd = () => {
    if (searchTerm) {
      const stockToAdd = availableStocks.find(
        (stock) => stock.name.toLowerCase() === searchTerm.toLowerCase()
      );
      if (stockToAdd && !watchlistItems.some((item) => item.name === stockToAdd.name)) {
        setWatchlistItems((prevItems) => [...prevItems, stockToAdd]);
        setSearchTerm("");
        toast({
          title: "Stock Added",
          description: `${stockToAdd.name} has been added to your watchlist.`,
        });
      } else if (
        watchlistItems.some((item) => item.name === stockToAdd?.name)
      ) {
        toast({
          variant: "destructive",
          title: "Already in Watchlist",
          description: `${stockToAdd.name} is already in your watchlist.`,
        });
      } else {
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
      setWatchlistItems((prevItems) => prevItems.slice(0, -1));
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
