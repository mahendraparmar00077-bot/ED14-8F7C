import ProtectedRoute from "@/components/auth/protected-route";

export default function WithdrawLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
      </div>
    </ProtectedRoute>
  );
}
