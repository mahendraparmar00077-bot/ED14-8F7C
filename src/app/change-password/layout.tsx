import ProtectedRoute from "@/components/auth/protected-route";
import { BottomNav } from "@/components/dashboard/bottom-nav";

export default function ChangePasswordLayout({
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
