'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Field {
  id: string;
  name: string;
  city: string;
  country: string;
  acreage: number;
  crop: string;
  lat: number;
  lng: number;
  notes: string;
  createdAt: string;
  status: 'Active' | 'Moderate' | 'Attention';
  health: number;
  pH: number;
  oc: number;
  tested: string;
}

export interface Device {
  id: string;
  sku: 'Soilo Scout' | 'Soilo Essence';
  assignedField: string;
  serialNumber: string;
  purchaseDate: string;
  online: boolean;
  battery: number;
  signal: number;
  tests: number;
  sync: string;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  date: string;
  fields: number;
  format: string;
  size: string;
  status: 'Ready' | 'Generating';
}

export interface AlertItem {
  id: string;
  sev: 'critical' | 'warning' | 'info';
  title: string;
  field: string;
  loc: string;
  param: string;
  t: string;
  resolved: boolean;
}

export interface Toggles {
  // Alert thresholds
  phThreshold: boolean;
  organicCarbon: boolean;
  npk: boolean;
  ec: boolean;
  deviceOffline: boolean;
  weatherRisk: boolean;
  csrdDataGap: boolean;
  mrvFrequency: boolean;
  pilotReportReady: boolean;
  complianceDeadline: boolean;
  // Scheduled reports
  weeklySoilSummary: boolean;
  monthlyCarbonReport: boolean;
  quarterlyFleetReport: boolean;
  // Notifications
  emailNotif: boolean;
  smsNotif: boolean;
  whatsappNotif: boolean;
}

export type RecommendationStatus = 'pending' | 'applied' | 'dismissed';

// ─── Toast ────────────────────────────────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
}

interface ToastCtxValue {
  toasts: Toast[];
  showToast: (type: ToastType, title: string, description?: string) => void;
  removeToast: (id: string) => void;
}

export const ToastContext = createContext<ToastCtxValue>({
  toasts: [],
  showToast: () => {},
  removeToast: () => {},
});

export function useToast() { return useContext(ToastContext); }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts(ts => ts.filter(t => t.id !== id));
  }, []);

  const showToast = useCallback((type: ToastType, title: string, description?: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(ts => [...ts, { id, type, title, description }]);
    setTimeout(() => removeToast(id), 3500);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

// ─── App Store ────────────────────────────────────────────────────────────────

const DEFAULT_TOGGLES: Toggles = {
  phThreshold: true,
  organicCarbon: true,
  npk: false,
  ec: false,
  deviceOffline: true,
  weatherRisk: false,
  csrdDataGap: true,
  mrvFrequency: false,
  pilotReportReady: true,
  complianceDeadline: true,
  weeklySoilSummary: true,
  monthlyCarbonReport: true,
  quarterlyFleetReport: false,
  emailNotif: true,
  smsNotif: false,
  whatsappNotif: false,
};

function useLS<T>(key: string, init: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [val, setVal] = useState<T>(() => {
    if (typeof window === 'undefined') return init;
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch { return init; }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }, [key, val]);

  return [val, setVal];
}

interface AppStoreCtxValue {
  fields: Field[];
  devices: Device[];
  reports: Report[];
  alerts: AlertItem[];
  toggles: Toggles;
  integrations: Record<string, boolean>;
  recommendations: Record<string, RecommendationStatus>;

  addField: (f: Omit<Field, 'id' | 'createdAt' | 'health' | 'pH' | 'oc' | 'tested' | 'status'>) => void;
  removeField: (id: string) => void;

  addDevice: (d: Omit<Device, 'id' | 'online' | 'battery' | 'signal' | 'tests' | 'sync'>) => void;
  removeDevice: (id: string) => void;
  reassignDevice: (id: string, field: string) => void;

  addReport: (r: { name: string; type: string; fields: number; format: string }) => string;
  updateReport: (id: string, patch: Partial<Report>) => void;
  removeReport: (id: string) => void;

  resolveAlert: (id: string) => void;

  setToggle: (key: keyof Toggles, value: boolean) => void;
  setIntegration: (key: string, value: boolean) => void;
  setRecommendation: (id: string, status: RecommendationStatus) => void;

  navigate: (page: string) => void;
  setNavigate: (fn: (page: string) => void) => void;
}

const AppStoreCtx = createContext<AppStoreCtxValue>({} as AppStoreCtxValue);
export function useStore() { return useContext(AppStoreCtx); }

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [fields, setFields] = useLS<Field[]>('soilo_fields', []);
  const [devices, setDevices] = useLS<Device[]>('soilo_devices', []);
  const [reports, setReports] = useLS<Report[]>('soilo_reports', []);
  const [alerts, setAlerts] = useLS<AlertItem[]>('soilo_alerts', []);
  const [toggles, setToggles] = useLS<Toggles>('soilo_toggles', DEFAULT_TOGGLES);
  const [integrations, setIntegrations] = useLS<Record<string, boolean>>('soilo_integrations', {});
  const [recommendations, setRecommendations] = useLS<Record<string, RecommendationStatus>>('soilo_recs', {});
  const [_navigate, _setNavigate] = useState<(page: string) => void>(() => () => {});

  const addField = useCallback((f: Omit<Field, 'id' | 'createdAt' | 'health' | 'pH' | 'oc' | 'tested' | 'status'>) => {
    const id = 'F-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    setFields(prev => [...prev, {
      ...f, id,
      createdAt: new Date().toISOString(),
      health: 75, pH: 6.5, oc: 2.0,
      tested: 'Not tested yet',
      status: 'Active',
    }]);
  }, [setFields]);

  const removeField = useCallback((id: string) => setFields(prev => prev.filter(f => f.id !== id)), [setFields]);

  const addDevice = useCallback((d: Omit<Device, 'id' | 'online' | 'battery' | 'signal' | 'tests' | 'sync'>) => {
    const prefix = d.sku === 'Soilo Essence' ? 'SE-' : 'SS-';
    const id = prefix + Math.floor(1000 + Math.random() * 9000);
    setDevices(prev => [...prev, {
      ...d, id, online: true, battery: 85, signal: 3, tests: 0, sync: 'Just now'
    }]);
  }, [setDevices]);

  const removeDevice = useCallback((id: string) => setDevices(prev => prev.filter(d => d.id !== id)), [setDevices]);

  const reassignDevice = useCallback((id: string, field: string) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, assignedField: field } : d));
  }, [setDevices]);

  const addReport = useCallback((r: { name: string; type: string; fields: number; format: string }) => {
    const id = 'RPT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    setReports(prev => [{
      id, ...r, date: today, size: '—', status: 'Generating' as const
    }, ...prev]);
    return id;
  }, [setReports]);

  const updateReport = useCallback((id: string, patch: Partial<Report>) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r));
  }, [setReports]);

  const removeReport = useCallback((id: string) => setReports(prev => prev.filter(r => r.id !== id)), [setReports]);

  const resolveAlert = useCallback((id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
  }, [setAlerts]);

  const setToggle = useCallback((key: keyof Toggles, value: boolean) => {
    setToggles(prev => ({ ...prev, [key]: value }));
  }, [setToggles]);

  const setIntegration = useCallback((key: string, value: boolean) => {
    setIntegrations(prev => ({ ...prev, [key]: value }));
  }, [setIntegrations]);

  const setRecommendation = useCallback((id: string, status: RecommendationStatus) => {
    setRecommendations(prev => ({ ...prev, [id]: status }));
  }, [setRecommendations]);

  const navigate = useCallback((page: string) => _navigate(page), [_navigate]);

  const setNavigate = useCallback((fn: (page: string) => void) => {
    _setNavigate(() => fn);
  }, []);

  return (
    <AppStoreCtx.Provider value={{
      fields, devices, reports, alerts, toggles, integrations, recommendations,
      addField, removeField,
      addDevice, removeDevice, reassignDevice,
      addReport, updateReport, removeReport,
      resolveAlert,
      setToggle, setIntegration, setRecommendation,
      navigate, setNavigate,
    }}>
      {children}
    </AppStoreCtx.Provider>
  );
}
