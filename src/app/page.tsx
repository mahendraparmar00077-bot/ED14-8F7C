import { AuthTabs } from "@/components/auth/auth-tabs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        <AuthTabs />
      </div>
    </main>
  );
}
