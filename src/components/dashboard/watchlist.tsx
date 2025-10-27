import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2 } from "lucide-react";
import Image from "next/image";

export function Watchlist() {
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
      <div className="mt-8 flex flex-col items-center justify-center text-center">
        <Image
          src="https://picsum.photos/seed/contracts/200/150"
          alt="Contract papers"
          width={200}
          height={150}
          data-ai-hint="documents"
          className="opacity-50"
        />
        <h2 className="mt-4 text-lg font-semibold">
          Add NFO-FUT Scripts to Watchlist
        </h2>
        <p className="text-muted-foreground">Add stocks from Add button</p>
        <Button className="mt-4">Deposit Money</Button>
      </div>
    </div>
  );
}
