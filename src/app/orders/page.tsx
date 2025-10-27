import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FolderOpen } from "lucide-react";

export default function OrdersPage() {
  const tabs = [
    { value: "open", label: "Open" },
    { value: "executed", label: "Executed" },
  ];

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Orders</h1>
      </header>
      <Tabs defaultValue="open" className="w-full">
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
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
              <FolderOpen className="h-16 w-16" />
              <p className="text-lg">You have no {tab.label.toLowerCase()} orders.</p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
