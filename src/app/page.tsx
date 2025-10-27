import { AuthTabs } from "@/components/auth/auth-tabs";
import { TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center justify-center gap-4 text-center">
          <TrendingUp className="h-12 w-12 text-primary" />
          <h1 className="text-3xl font-bold">TradePlus</h1>
          <p className="text-muted-foreground">
            Your platform for seamless trading. Please log in or register.
          </p>
        </div>
        <AuthTabs />
      </div>
    </main>
  );
}
