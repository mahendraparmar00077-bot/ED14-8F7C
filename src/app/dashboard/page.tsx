import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { NsefutWatchlist } from "@/components/dashboard/nsef-watchlist";
import { Watchlist } from "@/components/dashboard/watchlist";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Dashboard() {
  const marketTabs = ["NSEFUT", "NSEOPT", "MCXFUT", "MCXOPT", "BSEFUT"];

  return (
    <div className="flex flex-col">
      <DashboardHeader />
      <Tabs defaultValue="NSEFUT" className="w-full">
        <TabsList className="w-full justify-start rounded-none bg-transparent px-4">
          {marketTabs.map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="px-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="NSEFUT">
          <NsefutWatchlist />
        </TabsContent>
        {marketTabs.slice(1).map((tab) => (
          <TabsContent key={tab} value={tab}>
            <Watchlist />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
