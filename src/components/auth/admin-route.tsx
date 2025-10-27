'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { AlertTriangle } from 'lucide-react';

function UnauthorizedAccess() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-6 w-6 text-destructive" />
                        <span>Access Denied</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        You do not have the necessary permissions to access this page. Please contact an administrator if you believe this is an error.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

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
        }
      })
      .catch(() => {
        // Error getting token, assume not admin
      })
      .finally(() => {
        setIsCheckingAdmin(false);
      });

  }, [isUserLoading, user, router]);

  if (isUserLoading || isCheckingAdmin) {
    return (
        <div className="flex flex-col space-y-3 p-4">
          <Skeleton className="h-12 w-full" />
          <div className="p-4 space-y-4">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      );
  }

  if (!isAdmin) {
      return <UnauthorizedAccess />;
  }


  return <>{children}</>;
}
