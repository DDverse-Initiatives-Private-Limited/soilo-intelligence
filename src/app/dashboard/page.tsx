'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useStore } from '@/lib/store';
import { DashboardShell } from '@/components/dashboard/Layout';
import { ToastContainer } from '@/components/dashboard/Toast';
import {
  OverviewPage, FieldsPage, InsightsPage, RecommendationsPage,
  FleetPage, ReportsPage, CompliancePage, AlertsPage, SettingsPage,
  FilingPage, ESGPage, CarbonPage, VerificationPage, CopilotPage, AnalyticsPage, WorkflowPage,
} from '@/components/dashboard/pages';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const { setNavigate } = useStore();
  const router = useRouter();
  const [page, setPage] = useState('overview');
  const [reportType, setReportType] = useState('');

  const handleNav = useCallback((key: string) => {
    if (key.startsWith('reports:')) {
      setPage('reports');
      setReportType(key.slice('reports:'.length));
    } else {
      setPage(key);
      setReportType('');
    }
  }, []);

  useEffect(() => {
    setNavigate(handleNav);
  }, [setNavigate, handleNav]);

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

  function renderPage() {
    switch (page) {
      case 'overview':        return <OverviewPage />;
      case 'filing':          return <FilingPage />;
      case 'esg':             return <ESGPage />;
      case 'carbon':          return <CarbonPage />;
      case 'verification':    return <VerificationPage />;
      case 'fields':          return <FieldsPage />;
      case 'fleet':           return <FleetPage />;
      case 'insights':        return <InsightsPage />;
      case 'recommendations': return <RecommendationsPage />;
      case 'reports':         return <ReportsPage preselectedType={reportType} key={page + reportType} />;
      case 'copilot':         return <CopilotPage />;
      case 'analytics':       return <AnalyticsPage />;
      case 'workflow':        return <WorkflowPage />;
      case 'compliance':      return <CompliancePage />;
      case 'alerts':          return <AlertsPage />;
      case 'settings':        return <SettingsPage />;
      default:                return <OverviewPage />;
    }
  }

  return (
    <>
      <DashboardShell page={page} onNav={handleNav}>
        {renderPage()}
      </DashboardShell>
      <ToastContainer />
    </>
  );
}
