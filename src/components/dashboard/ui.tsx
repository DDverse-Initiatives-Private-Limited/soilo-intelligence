'use client';

import { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import * as LucideIcons from 'lucide-react';

// ---------- Dynamic Icon ----------
type IconProps = { name: string; size?: number; className?: string; style?: React.CSSProperties };
export function Icon({ name, size = 16, className = '', style }: IconProps) {
  const pascal = name.split('-').map((s: string) => s ? s[0].toUpperCase() + s.slice(1) : '').join('');
  const LIcon = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>>)[pascal];
  if (!LIcon) return null;
  return <LIcon size={size} className={className} style={style} />;
}

// ---------- Theme ----------
interface ThemeCtxValue { theme: string; toggle: () => void }
const ThemeCtx = createContext<ThemeCtxValue>({ theme: 'dark', toggle: () => {} });
export function useTheme() { return useContext(ThemeCtx); }

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('soilo_theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.body.classList.remove('theme-dark', 'theme-light');
    document.body.classList.add('theme-' + theme);
    try { localStorage.setItem('soilo_theme', theme); } catch {}
  }, [theme]);

  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }}>
      {children}
    </ThemeCtx.Provider>
  );
}

// ---------- Logo ----------
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-lg flex items-center justify-center"
           style={{ width: size + 8, height: size + 8, background: 'var(--green-3)' }}>
        <Icon name="leaf" size={size - 4} style={{ color: 'var(--green-1)' }} />
      </div>
      <span className="logo-word">Soilo</span>
    </div>
  );
}

// ---------- Status Pill ----------
export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Optimal: 'pill-green', High: 'pill-green', Good: 'pill-green', Healthy: 'pill-green',
    Active: 'pill-green', Online: 'pill-green', Applied: 'pill-green', 'On Track': 'pill-green',
    Low: 'pill-amber', Moderate: 'pill-amber', Pending: 'pill-amber', Warning: 'pill-amber', Attention: 'pill-amber',
    Critical: 'pill-red', Offline: 'pill-red', Dismissed: 'pill-red',
    Info: 'pill-blue',
    'Not Started': 'pill-blue',
  };
  return <span className={'pill ' + (map[status] || 'pill-green')}>{status}</span>;
}

// ---------- Page Header ----------
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-5">
      <div>
        <h1 className="text-[22px] font-bold text-1 tracking-tight">{title}</h1>
        {subtitle && <div className="text-[13px] text-mute mt-0.5">{subtitle}</div>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

// ---------- Stat Card ----------
interface StatCardProps { label: string; value: string | number; sub: string; icon: string; tone?: 'green' | 'amber' | 'red' | 'gold'; extra?: ReactNode }
export function StatCard({ label, value, sub, icon, tone = 'green', extra }: StatCardProps) {
  const toneMap = {
    green: { bg: 'var(--green-3)', fg: 'var(--green-1)' },
    amber: { bg: 'color-mix(in oklab, var(--warn) 22%, var(--bg-3))', fg: 'var(--warn)' },
    red:   { bg: 'color-mix(in oklab, var(--danger) 22%, var(--bg-3))', fg: 'var(--danger)' },
    gold:  { bg: 'color-mix(in oklab, var(--gold) 22%, var(--bg-3))', fg: 'var(--gold)' },
  };
  const t = toneMap[tone];
  return (
    <div className="card p-3.5 min-w-0">
      <div className="flex items-center gap-2 mb-2 min-w-0">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: t.bg, color: t.fg }}>
          <Icon name={icon} size={14} />
        </div>
        <div className="text-[10.5px] uppercase tracking-wider text-mute font-medium truncate">{label}</div>
      </div>
      <div className="text-[22px] font-bold text-1 leading-tight tabular-nums">{value}</div>
      <div className="text-[11.5px] text-3 mt-0.5 truncate">{sub}</div>
      {extra}
    </div>
  );
}

// ---------- Mini Ring ----------
export function MiniRing({ value, color }: { value: number; color?: string }) {
  const r = 18, c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <svg width="44" height="44" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r={r} stroke="var(--bg-3)" strokeWidth="4" fill="none" />
      <circle cx="22" cy="22" r={r} stroke={color || 'var(--green-1)'} strokeWidth="4" fill="none"
              strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
              transform="rotate(-90 22 22)" style={{ transition: 'stroke-dashoffset 1s ease' }} />
      <text x="22" y="22" dominantBaseline="central" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-1)">{value}</text>
    </svg>
  );
}

// ---------- Health Gauge ----------
export function HealthGauge({ value }: { value: number }) {
  const [v, setV] = useState(0);
  useEffect(() => { const id = setTimeout(() => setV(value), 60); return () => clearTimeout(id); }, [value]);
  const r = 78;
  const c = Math.PI * r;
  const off = c - (v / 100) * c;
  return (
    <div className="relative" style={{ width: 220, height: 140, margin: '0 auto' }}>
      <svg width="220" height="140" viewBox="0 0 220 140">
        <path d="M 22 120 A 88 88 0 0 1 198 120" stroke="var(--bg-3)" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M 22 120 A 88 88 0 0 1 198 120" stroke="var(--green-1)" strokeWidth="14" fill="none"
              strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} pathLength={c}
              style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
        <div className="text-[44px] font-bold text-1 leading-none tabular-nums">{v}</div>
        <div className="text-[11px] text-mute tracking-wider uppercase mt-1">out of 100</div>
      </div>
    </div>
  );
}
