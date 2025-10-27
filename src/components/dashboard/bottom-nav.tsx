
'use client';

import {
  Eye,
  FileText,
  Zap,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useUser } from "@/firebase";
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";

export function BottomNav() {
  const { user } = useUser();
  const pathname = usePathname();

  // Extract the user ID from the email (e.g., 'johndoe' from 'johndoe@tradeplus.com')
  const userId = user?.email?.split('@')[0].toUpperCase() || 'Account';

  const navItems = [
    { icon: Eye, label: "Market", href: "/dashboard" },
    { icon: FileText, label: "Orders", href: "/orders" },
    { icon: Zap, label: "Position", href: "/positions" },
    { icon: User, label: userId, href: "/profile" },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 border-t bg-background">
      <nav className="flex items-center justify-around">
        {navItems.map((item) => (
          <Link href={item.href} key={item.label} className="flex-1">
            <Button
              variant="ghost"
              className={cn(
                "flex h-16 w-full flex-col items-center justify-center gap-1 rounded-none text-xs",
                 pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>
    </footer>
  );
}
