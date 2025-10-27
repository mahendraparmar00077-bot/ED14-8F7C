import { ChevronDown } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">MarketWatch</h1>
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Trade smart, trade happy. Let your profits run.
      </p>
    </header>
  );
}
