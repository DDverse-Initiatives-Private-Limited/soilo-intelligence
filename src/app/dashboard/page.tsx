'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { DashboardShell } from '@/components/dashboard/Layout';
import {
  OverviewPage, FieldsPage, InsightsPage, RecommendationsPage,
  FleetPage, ReportsPage, CompliancePage, AlertsPage, SettingsPage,
} from '@/components/dashboard/pages';

const PAGES: Record<string, React.ComponentType> = {
  overview:        OverviewPage,
  fields:          FieldsPage,
  insights:        InsightsPage,
  recommendations: RecommendationsPage,
  fleet:           FleetPage,
  reports:         ReportsPage,
  compliance:      CompliancePage,
  alerts:          AlertsPage,
  settings:        SettingsPage,
};

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [page, setPage] = useState('overview');

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="h-screen flex items-center justify-center bg-0">
        <div className="text-mute text-sm">Loading…</div>
      </div>
    );
  }

  const PageEl = PAGES[page] || OverviewPage;

  return (
    <DashboardShell page={page} onNav={setPage}>
      <PageEl key={page} />
    </DashboardShell>
  );
}
