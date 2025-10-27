import { BottomNav } from "@/components/dashboard/bottom-nav";
import ProtectedRoute from "@/components/auth/protected-route";

export default function PositionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1 pb-16">{children}</main>
        <BottomNav />
      </div>
    </ProtectedRoute>
  );
}
