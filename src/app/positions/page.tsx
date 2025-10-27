import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Position = {
  quantity: number;
  name: string;
  pnl: number;
  ltp: number;
  invested: number;
};

const positions: Position[] = [
  {
    quantity: 1,
    name: "BANKNIFTY 25 APR CE 48300",
    pnl: 1833.75,
    ltp: 305.9,
    invested: 283.65,
  },
  {
    quantity: 2,
    name: "NIFTY 25 APR CE 22500",
    pnl: -550.5,
    ltp: 120.5,
    invested: 126.0,
  },
];

const totalPnl = positions.reduce((acc, pos) => acc + pos.pnl, 0);

export default function PositionsPage() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Active Trades</h1>
      </header>
      <main className="flex-1 flex-col bg-background p-4 pt-0">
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
            <Card key={position.name}>
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">{position.quantity} LOT</span>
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
                <div className="flex justify-between items-center text-sm">
                    <div>
                        <span className="text-muted-foreground">LTP </span>
                        <span>{position.ltp.toFixed(2)}</span>
                    </div>
                    <div>
                        <span className="text-muted-foreground">Invested </span>
                        <span>{position.invested.toFixed(2)}</span>
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
