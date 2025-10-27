'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait for user to be loaded
    }

    if (!user) {
      router.replace('/');
      return;
    }

    user.getIdTokenResult()
      .then((idTokenResult) => {
        const claims = idTokenResult.claims;
        if (claims.isAdmin) {
          setIsAdmin(true);
        } else {
          // If not admin, redirect to a non-admin page
          router.replace('/dashboard');
        }
      })
      .catch(() => {
        // Error getting token, redirect
        router.replace('/dashboard');
      })
      .finally(() => {
        setIsCheckingAdmin(false);
      });

  }, [isUserLoading, user, router]);

  if (isUserLoading || isCheckingAdmin || !isAdmin) {
    return (
        <div className="flex flex-col space-y-3 p-4">
          <Skeleton className="h-[125px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      );
  }

  return <>{children}</>;
}
