'use client';

import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
        <Link href="/profile" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Reports</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
            <FileText className="h-16 w-16" />
            <p className="text-lg">You have no reports available.</p>
        </div>
      </main>
    </div>
  );
}
