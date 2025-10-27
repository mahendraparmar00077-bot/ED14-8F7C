"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

const nseFutContracts: WatchlistItemData[] = [
  {
    name: "NIFTY FUT",
    expiry: "25 Jul 2024",
    price: "23,550.10",
    change: "49.50",
    changePercent: "0.21%",
    isPositive: true,
  },
  {
    name: "BANKNIFTY FUT",
    expiry: "25 Jul 2024",
    price: "51,750.85",
    change: "-150.25",
    changePercent: "-0.29%",
    isPositive: false,
  },
  {
    name: "FINNIFTY FUT",
    expiry: "30 Jul 2024",
    price: "22,980.40",
    change: "25.10",
    changePercent: "0.11%",
    isPositive: true,
  },
  {
    name: "MIDCPNIFTY FUT",
    expiry: "29 Jul 2024",
    price: "12,200.60",
    change: "-30.70",
    changePercent: "-0.25%",
    isPositive: false,
  },
];

export function NsefutWatchlist() {
  const { toast } = useToast();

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
        {nseFutContracts.map((item) => (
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
