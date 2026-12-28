'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { DashboardSkeleton } from '@/components/ui/Skeletons';

export default function ProtectedRoute({
  children,
  allowedRoles = null,
  requireApprovedSeller = false,
}) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace('/unauthorized');
      return;
    }

    if (requireApprovedSeller && (user.role !== 'seller' || user.sellerStatus !== 'approved')) {
      router.replace('/unauthorized');
    }
  }, [loading, isAuthenticated, user, allowedRoles, requireApprovedSeller, router]);

  if (loading || !isAuthenticated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <DashboardSkeleton />
      </div>
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return null;
  }

  if (requireApprovedSeller && (user.role !== 'seller' || user.sellerStatus !== 'approved')) {
    return null;
  }

  return children;
}
