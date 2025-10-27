import {
  Eye,
  FileText,
  Zap,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function BottomNav() {
  const navItems = [
    { icon: Eye, label: "Market", href: "#" },
    { icon: FileText, label: "Orders", href: "#" },
    { icon: Zap, label: "Position", href: "#" },
    { icon: User, label: "GSU800", href: "#" },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 border-t bg-background">
      <nav className="flex items-center justify-around">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="flex h-16 flex-col items-center justify-center gap-1 text-xs"
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>
    </footer>
  );
}
