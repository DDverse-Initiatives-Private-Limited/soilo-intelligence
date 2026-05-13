'use client';

import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  TEST_LOCATIONS, FIELDS, ACTIVITY, CARBON_TREND, PARAM_DISTRIBUTION, REGIONAL,
  TREND_12, RECOMMENDATIONS, COMPLIANCE_RECS, DEVICES, REPORTS, ALERTS,
  INSIGHTS_AI, FRAMEWORKS, FILING_DEADLINES, PARAM_COMPLIANCE, AUDIT_TRAIL, REPORT_TYPES,
} from '@/lib/data';
import { Icon, StatusPill, PageHeader, StatCard, HealthGauge, MiniRing } from './ui';

// ------ USA Map ------
function USAMap() {
  const [hover, setHover] = useState<typeof TEST_LOCATIONS[0] | null>(null);
  const statusColor = (s: string) => s === 'healthy' ? 'var(--green-1)' : s === 'moderate' ? 'var(--warn)' : 'var(--danger)';
  const usaPath = "M5,26 L10,18 L18,16 L24,18 L31,16 L40,17 L47,18 L52,17 L60,17 L70,18 L76,17 L85,18 L92,20 L96,24 L96,30 L94,33 L90,34 L86,36 L84,40 L86,44 L83,48 L80,50 L78,54 L72,60 L66,66 L60,72 L55,76 L48,78 L42,78 L36,74 L30,68 L24,62 L18,55 L13,48 L8,40 L5,33 Z";
  return (
    <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
      <div className="absolute inset-0 rounded-xl map-bg overflow-hidden border b-border" />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="none">
        <defs><pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M 6 0 L 0 0 0 6" fill="none" stroke="var(--border)" strokeWidth="0.15" /></pattern></defs>
        <rect width="100" height="80" fill="url(#grid)" opacity="0.5" />
        <path d={usaPath} fill="color-mix(in oklab, var(--green-1) 8%, transparent)" stroke="var(--green-1)" strokeOpacity="0.5" strokeWidth="0.25" />
      </svg>
      <div className="absolute inset-0">
        {TEST_LOCATIONS.map(loc => (
          <div key={loc.id} className="absolute -translate-x-1/2 -translate-y-1/2"
               style={{ left: loc.x + '%', top: loc.y + '%' }}
               onMouseEnter={() => setHover(loc)} onMouseLeave={() => setHover(null)}>
            <div className="relative">
              <span className="absolute inset-0 rounded-full" style={{ width: 14, height: 14, background: statusColor(loc.status), opacity: 0.4, animation: 'pulse-dot 2s infinite' }} />
              <span className="block rounded-full border-2" style={{ width: 12, height: 12, background: statusColor(loc.status), borderColor: 'var(--bg-2)', position: 'relative' }} />
            </div>
            {hover?.id === loc.id && (
              <div className="tip" style={{ top: -8 }}>
                <div className="font-semibold text-1">{loc.city}, {loc.state}</div>
                <div className="text-mute mt-0.5">{loc.tests} tests · <span style={{ color: statusColor(loc.status) }}>{loc.status === 'healthy' ? 'Healthy' : loc.status === 'moderate' ? 'Moderate' : 'Needs Attention'}</span></div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] text-mute uppercase tracking-wider">Test Locations</div>
          <div className="text-sm font-semibold text-1">United States</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[11px] text-mute">Total Tests</div>
            <div className="text-sm font-semibold text-1 tabular-nums">4,811</div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 left-4 flex items-center gap-3 px-3 py-1.5 rounded-lg" style={{ background: 'color-mix(in oklab, var(--bg-0) 70%, transparent)', border: '1px solid var(--border)' }}>
        <span className="flex items-center gap-1.5 text-[11px] text-2"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--green-1)' }} />Healthy</span>
        <span className="flex items-center gap-1.5 text-[11px] text-2"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--warn)' }} />Moderate</span>
        <span className="flex items-center gap-1.5 text-[11px] text-2"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--danger)' }} />Needs Attention</span>
      </div>
    </div>
  );
}

// ------ Overview ------
export function OverviewPage() {
  return (
    <div className="fade-in">
      <PageHeader title="Overview" subtitle="Real-time soil intelligence across your fleet" actions={
        <>
          <button className="btn btn-ghost"><Icon name="download" size={14} />Export</button>
          <button className="btn btn-primary"><Icon name="plus" size={14} />New Test</button>
        </>
      } />
      <div className="grid grid-cols-6 gap-3 mb-5">
        <StatCard label="Active Fields"     value="24"     sub="Across 6 states"         icon="layout-grid"   tone="green" />
        <StatCard label="Samples Today"     value="48"     sub="↑ 12 from yesterday"     icon="arrow-up-right" tone="green" />
        <StatCard label="Soil Health Index" value="78"     sub="Good"                    icon="leaf"           tone="green" />
        <StatCard label="Devices Online"    value="19/24"  sub="5 offline"               icon="triangle-alert" tone="amber" />
        <StatCard label="CSRD Readiness"    value="78%"    sub="ESRS E4 data coverage"   icon="shield"         tone="green" />
        <StatCard label="Carbon Credits"    value="1,240t" sub="Est. $24,800 value"      icon="leaf"           tone="gold"  />
      </div>

      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '3fr 2fr' }}>
        <div className="card-flat p-4 flex flex-col">
          <USAMap />
          <div className="grid grid-cols-4 gap-2 mt-4 flex-1">
            {[
              { city: 'Chicago, IL',  tests: 847, status: 'healthy',   delta: '+12%', spark: [22,28,26,34,38,42,48] },
              { city: 'Ames, IA',     tests: 623, status: 'healthy',   delta: '+8%',  spark: [18,22,26,24,30,32,36] },
              { city: 'Fresno, CA',   tests: 445, status: 'healthy',   delta: '+15%', spark: [12,14,18,22,26,30,34] },
              { city: 'Dallas, TX',   tests: 198, status: 'attention', delta: '-4%',  spark: [22,26,24,20,18,16,14] },
            ].map(t => {
              const color = t.status === 'healthy' ? 'var(--green-1)' : t.status === 'moderate' ? 'var(--warn)' : 'var(--danger)';
              const deltaColor = t.delta.startsWith('+') ? 'var(--green-1)' : 'var(--danger)';
              const max = Math.max(...t.spark);
              return (
                <div key={t.city} className="rounded-lg p-3 bg-1 border b-border-soft flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                    <span className="text-[11px] text-3 truncate">{t.city}</span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <div className="text-lg font-bold text-1 tabular-nums leading-none">{t.tests}</div>
                    <div className="text-[10.5px] tabular-nums" style={{ color: deltaColor }}>{t.delta}</div>
                  </div>
                  <div className="text-[10px] text-mute mt-0.5">tests this season</div>
                  <div className="flex items-end gap-1 mt-auto pt-3" style={{ height: 36 }}>
                    {t.spark.map((v, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: (v / max * 100) + '%', background: color, opacity: 0.35 + (i / t.spark.length) * 0.65 }} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-flat p-5 flex flex-col">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-mute">Soil Health Index</div>
              <div className="text-sm text-1 font-semibold">Fleet average</div>
            </div>
            <span className="pill pill-green">Good</span>
          </div>
          <HealthGauge value={78} />
          <div className="grid grid-cols-4 gap-1 text-center text-[10px] text-mute mt-1 mb-5">
            <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--green-1)' }} />Excellent 90+</div>
            <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--green-2)' }} />Good 70–89</div>
            <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--warn)' }} />Moderate 50–69</div>
            <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--danger)' }} />Poor &lt;50</div>
          </div>
          <div className="divider mb-4" />
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-1">Key Parameters</div>
            <span className="text-[11px] text-mute">Field A7 · Chicago</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {[
              { name: 'pH',             value: '6.4',      icon: 'flask-conical', status: 'Optimal' },
              { name: 'Organic Carbon', value: '2.4%',     icon: 'leaf',          status: 'High'    },
              { name: 'NPK',            value: '24-18-12', icon: 'sprout',        status: 'Optimal' },
              { name: 'EC',             value: '0.62 dS/m', icon: 'zap',          status: 'Good'    },
            ].map(p => (
              <div key={p.name} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-1 border b-border-soft">
                <Icon name={p.icon} size={15} className="text-green-1" />
                <div className="text-[13px] text-1 flex-1">{p.name}</div>
                <div className="text-[13px] font-semibold text-1 tabular-nums">{p.value}</div>
                <StatusPill status={p.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-flat p-4 mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-semibold text-1">Active Filings</div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { name: 'CSRD',      due: 'Dec 31, 2026', status: 'Optimal' },
            { name: 'ACR',       due: 'Mar 31, 2027', status: 'Optimal' },
            { name: 'Verra VCS', due: 'Aug 15, 2026', status: 'Pending' },
            { name: 'EU CAP',    due: 'Dec 31, 2026', status: 'Attention' },
          ].map(f => (
            <div key={f.name} className="rounded-lg p-3 bg-1 border b-border-soft flex items-center gap-3">
              <Icon name="shield" size={16} className="text-3" />
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-semibold text-1">{f.name}</div>
                <div className="text-[10.5px] text-mute">Due {f.due}</div>
              </div>
              <StatusPill status={f.status} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '13fr 7fr' }}>
        <div className="card-flat p-5">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-mute">Organic Carbon Improvement</div>
              <div className="text-sm font-semibold text-1">4-season trend across all active fields</div>
            </div>
          </div>
          <div style={{ height: 240 }}>
            <ResponsiveContainer>
              <AreaChart data={CARBON_TREND} margin={{ top: 18, right: 24, bottom: 0, left: -12 }}>
                <defs>
                  <linearGradient id="oc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="var(--gold)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="season" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 3]} tickFormatter={v => v + '%'} />
                <RTooltip />
                <Area type="monotone" dataKey="oc" stroke="var(--gold)" strokeWidth={2.5} fill="url(#oc)" dot={{ fill: 'var(--gold)', r: 5, strokeWidth: 2, stroke: 'var(--bg-2)' }} activeDot={{ r: 7 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card-flat p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-1">Recent Activity</div>
          </div>
          <div className="flex flex-col">
            {ACTIVITY.map((a, i) => {
              const iconMap: Record<string, string> = { test: 'check-circle-2', alert: 'triangle-alert', device: 'cpu', report: 'file-text', field: 'map-pin' };
              const tone = a.tone === 'red' ? 'var(--danger)' : a.tone === 'green' ? 'var(--green-1)' : 'var(--text-mute)';
              return (
                <div key={i} className="flex gap-3 py-2.5" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border-soft)' }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--bg-1)', color: tone, border: '1px solid var(--border)' }}>
                    <Icon name={iconMap[a.kind]} size={13} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] text-1">{a.text}</div>
                    <div className="text-[11px] text-mute truncate">{a.sub}</div>
                  </div>
                  <div className="text-[10px] text-mute whitespace-nowrap mt-0.5">{a.t}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ------ Fields ------
const PARAMETERS_DETAIL = [
  { name: 'pH',             value: '6.4',  unit: '',      status: 'Optimal', optimal: '6.2–7.0'   },
  { name: 'Organic Carbon', value: '2.4',  unit: '%',     status: 'Good',    optimal: '2.0–5.0%'  },
  { name: 'Nitrogen',       value: '0.24', unit: '%',     status: 'Optimal', optimal: '0.15–0.30%' },
  { name: 'Phosphorus',     value: '38',   unit: 'ppm',   status: 'High',    optimal: '15–50 ppm' },
  { name: 'Potassium',      value: '210',  unit: 'ppm',   status: 'Optimal', optimal: '150–250 ppm' },
  { name: 'Moisture',       value: '28',   unit: '%',     status: 'Optimal', optimal: '20–35%'    },
  { name: 'Temperature',    value: '18',   unit: '°C',    status: 'Good',    optimal: '10–25°C'   },
  { name: 'Zinc',           value: '0.8',  unit: 'ppm',   status: 'Low',     optimal: '1.0–3.0 ppm' },
];

export function FieldsPage() {
  const [selected, setSelected] = useState(FIELDS[0]);
  const healthColor = (s: number) => s >= 80 ? 'pill-green' : s >= 65 ? 'pill-amber' : 'pill-red';
  const statusColor = (st: string) => ({ Active: 'pill-green', Moderate: 'pill-amber', Attention: 'pill-red' }[st] || 'pill-green');
  return (
    <div className="fade-in">
      <PageHeader title="Fields Management" subtitle={`${FIELDS.length} fields across 12 US locations`} actions={
        <button className="btn btn-primary"><Icon name="plus" size={14} />Add New Field</button>
      } />
      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card-flat overflow-hidden">
          <div className="flex items-center gap-2 p-3 border-b b-border-soft bg-1">
            <select className="input"><option>All States</option></select>
            <select className="input"><option>All Status</option></select>
            <select className="input"><option>All Crops</option></select>
            <div className="flex-1" />
            <div className="relative">
              <Icon name="search" size={14} className="text-mute absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input className="input pl-8" placeholder="Search field name…" />
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ minWidth: 880, whiteSpace: 'nowrap' }}>
              <thead>
                <tr><th>Field</th><th>Location</th><th>Acres</th><th>Crop</th><th>Last Tested</th><th>Health</th><th>pH</th><th>OC</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {FIELDS.map(f => (
                  <tr key={f.id} onClick={() => setSelected(f)}
                      style={selected.id === f.id ? { background: 'color-mix(in oklab, var(--green-1) 8%, transparent)' } : {}}>
                    <td><div className="font-semibold text-1">{f.id}</div></td>
                    <td className="text-2">{f.loc}</td>
                    <td className="tabular-nums">{f.acres}</td>
                    <td>{f.crop}</td>
                    <td className="text-mute">{f.tested}</td>
                    <td><span className={'pill ' + healthColor(f.health)}>{f.health}</span></td>
                    <td className="tabular-nums">{f.pH}</td>
                    <td className="tabular-nums">{f.oc}%</td>
                    <td><span className={'pill ' + statusColor(f.status)}>{f.status}</span></td>
                    <td>
                      <div className="flex gap-1 text-mute" onClick={e => e.stopPropagation()}>
                        <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="eye" size={14} /></button>
                        <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="flask-conical" size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card-flat p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-1">{selected.id}</h3>
                <StatusPill status={selected.status} />
              </div>
              <div className="text-[12px] text-mute mt-0.5">{selected.loc} · {selected.acres} acres · {selected.crop}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] uppercase tracking-wider text-mute">Health</div>
              <div className="text-2xl font-bold text-green-1 tabular-nums">{selected.health}</div>
            </div>
          </div>
          <div className="text-[11px] uppercase tracking-wider text-mute mt-5 mb-2">Parameters</div>
          <div className="scroll-y" style={{ maxHeight: 360 }}>
            {PARAMETERS_DETAIL.map(p => (
              <div key={p.name} className="flex items-center gap-3 py-2 border-b b-border-soft">
                <div className="flex-1">
                  <div className="text-[13px] text-1">{p.name}</div>
                  <div className="text-[10.5px] text-mute">Optimal {p.optimal}</div>
                </div>
                <div className="w-20 meter"><i style={{ width: (p.status === 'Low' ? 35 : 78) + '%', background: p.status === 'Low' ? 'var(--warn)' : 'var(--green-1)' }} /></div>
                <div className="w-16 text-right text-[12.5px] font-semibold text-1 tabular-nums">{p.value}<span className="text-mute font-normal text-[10px] ml-0.5">{p.unit}</span></div>
              </div>
            ))}
          </div>
          <div className="rounded-xl mt-4 p-3" style={{ background: 'color-mix(in oklab, var(--green-1) 8%, transparent)', border: '1px solid color-mix(in oklab, var(--green-1) 25%, transparent)' }}>
            <div className="flex items-center gap-2 mb-1">
              <Icon name="sparkles" size={14} className="text-green-1" />
              <div className="text-[12px] font-semibold text-1">SoiloRx Recommendation</div>
            </div>
            <div className="text-[12px] text-2 leading-relaxed">Zinc trending low. Apply 1.2 kg/acre foliar zinc sulphate before V6 stage to avoid yield penalty on this {selected.crop.toLowerCase()} field.</div>
          </div>
          <div className="flex gap-2 mt-3">
            <button className="btn btn-ghost flex-1"><Icon name="history" size={13} />History</button>
            <button className="btn btn-ghost flex-1"><Icon name="download" size={13} />Export</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------ Insights ------
export function InsightsPage() {
  const [trendsOn, setTrendsOn] = useState({ pH: true, oc: true, npk: true });
  const [range, setRange] = useState('1Y');
  const csrdR = 78, csrdC = Math.PI * 2 * 32;
  return (
    <div className="fade-in">
      <PageHeader title="Soil Intelligence Insights" subtitle="Patterns and outliers across your fleet" />
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Most Deficient Parameter</div>
          <div className="flex items-baseline gap-2"><div className="text-3xl font-bold text-1">Zinc</div><div className="text-sm text-warn">67% of fields</div></div>
          <div className="text-[12px] text-mute mt-2">Foliar zinc application recommended across Texas and Tennessee fields.</div>
        </div>
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Best Performing Region</div>
          <div className="flex items-baseline gap-2"><div className="text-3xl font-bold text-1">Midwest</div><div className="text-sm text-green-1">Avg 84</div></div>
          <div className="text-[12px] text-mute mt-2">Up from 78 last season. Cover-crop adoption paying off.</div>
        </div>
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Carbon Sequestration</div>
          <div className="flex items-baseline gap-2"><div className="text-3xl font-bold text-1 tabular-nums">1,240</div><div className="text-sm text-3">tCO₂e this season</div></div>
          <div className="text-[12px] text-mute mt-2">On track for MRV-grade verification by Season 6.</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-1">Parameter Status Across All Fields</div>
          <div className="text-[11px] text-mute mb-4">Optimal · Moderate · Deficient distribution per parameter</div>
          <div style={{ height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={PARAM_DISTRIBUTION} layout="vertical" margin={{ left: 4, right: 16 }} barCategoryGap={4}>
                <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} />
                <YAxis dataKey="p" type="category" tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} width={92} />
                <RTooltip />
                <Bar dataKey="optimal"   stackId="x" fill="var(--green-1)" />
                <Bar dataKey="moderate"  stackId="x" fill="var(--warn)" />
                <Bar dataKey="deficient" stackId="x" fill="var(--danger)" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-1">Regional Performance</div>
          <div className="text-[11px] text-mute mb-4">Current vs previous season</div>
          <div style={{ height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={REGIONAL} margin={{ left: -10, right: 8, top: 12 }}>
                <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="region" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <RTooltip />
                <Legend wrapperStyle={{ fontSize: 11, color: 'var(--text-3)' }} />
                <Bar dataKey="previous" name="Last Season" fill="var(--green-3)" radius={[4,4,0,0]} />
                <Bar dataKey="current"  name="This Season" fill="var(--green-1)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card-flat p-5 mb-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-sm font-semibold text-1">Trend Analysis</div>
            <div className="text-[11px] text-mute">12-month series across pH, organic carbon, and NPK</div>
          </div>
          <div className="flex gap-1">
            {['3M','6M','1Y','All'].map(r => (
              <button key={r} onClick={() => setRange(r)} className="btn btn-ghost px-2.5 py-1 text-[11px]" style={range === r ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}}>{r}</button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          {([['pH','pH','var(--green-1)'],['oc','Organic Carbon','var(--gold)'],['npk','NPK Composite','#60A5FA']] as const).map(([k,label,color]) => (
            <button key={k} onClick={() => setTrendsOn(s => ({ ...s, [k]: !s[k] }))}
                    className="flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md bg-1 border b-border"
                    style={{ opacity: trendsOn[k as keyof typeof trendsOn] ? 1 : 0.45 }}>
              <span className="w-2 h-2 rounded-full" style={{ background: color }} />{label}
            </button>
          ))}
        </div>
        <div style={{ height: 260 }}>
          <ResponsiveContainer>
            <LineChart data={TREND_12} margin={{ left: -10, right: 12 }}>
              <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="r" orientation="right" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip />
              {trendsOn.pH  && <Line yAxisId="l" type="monotone" dataKey="pH"  stroke="var(--green-1)" strokeWidth={2.2} dot={false} />}
              {trendsOn.oc  && <Line yAxisId="l" type="monotone" dataKey="oc"  stroke="var(--gold)"    strokeWidth={2.2} dot={false} />}
              {trendsOn.npk && <Line yAxisId="r" type="monotone" dataKey="npk" stroke="#60A5FA"        strokeWidth={2.2} dot={false} />}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card-flat p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="text-sm font-semibold text-1">SoiloRx Intelligence</div>
          <span className="pill" style={{ background: 'color-mix(in oklab, var(--green-1) 18%, transparent)', color: 'var(--green-1)', border: '1px solid color-mix(in oklab, var(--green-1) 30%, transparent)' }}>
            <Icon name="sparkles" size={10} /> AI
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {INSIGHTS_AI.map((item, idx) => (
            <div key={idx} className="card p-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>
                <Icon name={item.icon} size={16} />
              </div>
              <div className="text-[13px] font-semibold text-1 leading-snug mb-1.5">{item.headline}</div>
              <div className="text-[12px] text-3 leading-relaxed">{item.body}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="shield" size={16} className="text-green-1" />
          <div className="text-sm font-semibold text-1">Regulatory Intelligence</div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-3">CSRD Readiness Score</div>
            <div className="flex items-center gap-4">
              <svg width="100" height="100" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" stroke="var(--bg-3)" strokeWidth="6" fill="none" />
                <circle cx="40" cy="40" r="32" stroke="var(--green-1)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={csrdC} strokeDashoffset={csrdC - (csrdR / 100) * csrdC} transform="rotate(-90 40 40)" />
                <text x="40" y="40" dominantBaseline="central" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--text-1)">{csrdR}</text>
                <text x="40" y="54" dominantBaseline="central" textAnchor="middle" fontSize="8" fill="var(--text-mute)">/ 100</text>
              </svg>
              <div className="flex-1">
                <div className="text-[12px] text-2 leading-snug">Your Soilo data covers 78% of ESRS E4 requirements.</div>
                <div className="text-[11px] text-green-1 mt-2">3 parameters need more frequent testing for 95% readiness.</div>
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-3">Carbon Credit Potential</div>
            <div className="text-3xl font-bold text-1 tabular-nums leading-none">1,240<span className="text-base text-3 font-normal ml-1">tCO₂e</span></div>
            <div className="text-[12px] text-2 mt-2">Estimated sequestration across enrolled fields this season</div>
            <div className="mt-3 px-3 py-2 rounded-lg" style={{ background: 'color-mix(in oklab, var(--gold) 14%, transparent)', border: '1px solid color-mix(in oklab, var(--gold) 32%, transparent)' }}>
              <div className="text-[11px] text-mute">Credit value estimate</div>
              <div className="text-base font-bold text-gold tabular-nums">$24,800<span className="text-[11px] text-3 font-normal ml-1">at $20/t</span></div>
            </div>
          </div>
          <div className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-3">MRV Data Quality Index</div>
            <div className="text-3xl font-bold text-1 tabular-nums leading-none">91%</div>
            <div className="text-[12px] text-2 mt-2">Geo-tagging completeness · frequency · coverage</div>
            <div className="mt-3 flex flex-col gap-1.5">
              {([['Geo-tagging', 100], ['Frequency', 87], ['Coverage', 91]] as [string, number][]).map(([l, v]) => (
                <div key={l}><div className="flex items-center justify-between text-[11px]"><span className="text-3">{l}</span><span className="text-1 tabular-nums">{v}%</span></div><div className="meter mt-0.5"><i style={{ width: v + '%' }} /></div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------ Recommendations ------
export function RecommendationsPage() {
  const [mode, setMode] = useState<'Agronomic' | 'Compliance-Driven'>('Agronomic');
  const urgencyPill = (u: string) => u === 'High' ? 'pill-red' : u === 'Medium' ? 'pill-amber' : 'pill-green';
  const summary = [
    { name: 'Applied',   value: 40, color: 'var(--green-1)' },
    { name: 'Pending',   value: 35, color: 'var(--warn)'    },
    { name: 'Dismissed', value: 25, color: 'var(--text-mute)' },
  ];
  const list = mode === 'Agronomic' ? RECOMMENDATIONS : COMPLIANCE_RECS;
  return (
    <div className="fade-in">
      <PageHeader title="SoiloRx AI Recommendations" subtitle="Auto-generated, field-specific actions" actions={
        <button className="btn btn-ghost"><Icon name="filter" size={14} />Customize</button>
      } />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1 p-1 bg-1 rounded-lg border b-border">
          {(['Agronomic', 'Compliance-Driven'] as const).map(m => (
            <button key={m} onClick={() => setMode(m)} className="px-3 py-1.5 rounded-md text-[12.5px]" style={mode === m ? { background: 'var(--bg-3)', color: 'var(--text-1)' } : { color: 'var(--text-3)' }}>
              <span className="inline-flex items-center gap-1.5"><Icon name={m === 'Agronomic' ? 'sprout' : 'shield'} size={12} />{m}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="flex flex-col gap-3">
          {list.map(r => (
            <div key={r.id} className="card p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>
                  <Icon name={mode === 'Compliance-Driven' ? 'shield' : 'sparkles'} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[12.5px] font-semibold text-1">{r.field} · {r.loc}</span>
                    <span className={'pill ' + urgencyPill(r.urgency)}>{r.urgency}</span>
                    <span className="pill" style={{ background: 'var(--bg-1)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>{r.param}</span>
                    {r.framework && <span className="pill pill-blue"><Icon name="shield" size={10} />{r.framework}</span>}
                    <span className="text-[10.5px] text-mute ml-auto">{r.ts}</span>
                  </div>
                  <div className="text-[13px] text-1 leading-relaxed mb-3">{r.action}</div>
                  <div className="flex items-center gap-5 mb-3 text-[12px]">
                    <div className="flex items-center gap-1.5"><Icon name="trending-up" size={13} className="text-green-1" /><span className="text-mute">Yield</span><span className="font-semibold text-1">{r.yield}</span></div>
                    <div className="flex items-center gap-1.5"><Icon name="dollar-sign" size={13} className="text-3" /><span className="text-mute">Cost</span><span className="font-semibold text-1">{r.cost}</span></div>
                    <div className="ml-auto"><StatusPill status={r.status} /></div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn btn-primary"><Icon name="check" size={13} />Mark as Applied</button>
                    <button className="btn btn-ghost"><Icon name="x" size={13} />Dismiss</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div className="card-flat p-5">
            <div className="text-sm font-semibold text-1 mb-1">This Season Summary</div>
            <div className="text-[11px] text-mute mb-4">47 total recommendations</div>
            <div style={{ height: 200 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={summary} dataKey="value" innerRadius={48} outerRadius={78} paddingAngle={2}>
                    {summary.map((s, i) => <Cell key={i} fill={s.color} stroke="var(--bg-2)" strokeWidth={2} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              {summary.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-[12px]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-2 flex-1">{s.name}</span>
                  <span className="font-semibold text-1 tabular-nums">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card-flat p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute">If all applied</div>
            <div className="flex items-baseline gap-2 mt-1">
              <div className="text-3xl font-bold text-green-1 tabular-nums">+23%</div>
              <div className="text-[12px] text-3">est. yield uplift</div>
            </div>
            <div className="divider my-4" />
            <div className="text-[11px] uppercase tracking-wider text-mute">Cost to implement pending</div>
            <div className="flex items-baseline gap-2 mt-1">
              <div className="text-3xl font-bold text-1 tabular-nums">$4,200</div>
              <div className="text-[12px] text-3">across 8 fields</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------ Fleet ------
export function FleetPage() {
  return (
    <div className="fade-in">
      <PageHeader title="Device Fleet Management" subtitle="24 Soilo Essence & Scout devices in the field" actions={
        <button className="btn btn-primary"><Icon name="plus" size={14} />Register Device</button>
      } />
      <div className="grid grid-cols-5 gap-3 mb-5">
        <StatCard label="Total Devices"    value={24}     sub="Provisioned"     tone="green" icon="cpu"           />
        <StatCard label="Online"           value={19}     sub="Healthy"         tone="green" icon="wifi"          />
        <StatCard label="Offline"          value={5}      sub="Investigate"     tone="red"   icon="wifi-off"      />
        <StatCard label="Tests Today"      value={48}     sub="↑ 12 from yest." tone="green" icon="flask-conical" />
        <StatCard label="Tests this Month" value="1,247"  sub="On pace"         tone="green" icon="calendar"      />
      </div>
      <div className="grid grid-cols-4 gap-3 mb-5">
        {DEVICES.slice(0, 12).map(d => {
          const off = !d.online;
          return (
            <div key={d.id} className="card p-3" style={off ? { borderColor: 'color-mix(in oklab, var(--danger) 45%, transparent)', opacity: 0.7 } : {}}>
              <div className="rounded-lg flex items-center justify-center mb-3" style={{ height: 80, background: 'var(--bg-1)', border: '1px dashed var(--border)' }}>
                <Icon name={d.sku.includes('Essence') ? 'cylinder' : 'cpu'} size={28} className="text-3" />
              </div>
              <div className="flex items-center justify-between">
                <div className="font-semibold text-1 text-[13.5px] mono">{d.id}</div>
                <span className="flex items-center gap-1 text-[10.5px]" style={{ color: off ? 'var(--danger)' : 'var(--green-1)' }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} />{off ? 'Offline' : 'Online'}
                </span>
              </div>
              <div className="text-[11px] text-mute">{d.sku}</div>
              <div className="text-[11.5px] text-2 mt-1">{d.loc}</div>
              <div className="divider my-2" />
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1 text-3"><Icon name="battery" size={12} />{d.battery}%</span>
                <span className="flex items-center gap-1 text-3"><Icon name="signal" size={12} />{d.signal || '—'}</span>
                <span className="text-mute">{d.tests} tests</span>
              </div>
              <div className="text-[10.5px] text-mute mt-1">Last sync · {d.sync}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ------ Reports ------
export function ReportsPage() {
  const [fmt, setFmt] = useState('PDF');
  return (
    <div className="fade-in">
      <PageHeader title="Reports & Exports" subtitle="Generate, download, and schedule reports" actions={
        <button className="btn btn-primary"><Icon name="sparkles" size={14} />Generate Report</button>
      } />
      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Generate Report</div>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5"><span className="text-[11px] text-mute">Report Type</span><select className="input">{REPORT_TYPES.map(t => <option key={t}>{t}</option>)}</select></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] text-mute">Date Range</span><select className="input"><option>Last 30 days</option><option>This quarter</option><option>This year</option></select></label>
            <label className="flex flex-col gap-1.5"><span className="text-[11px] text-mute">Fields</span><select className="input"><option>All 24 fields</option><option>Midwest only</option><option>South only</option></select></label>
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-mute">Format</span>
              <div className="flex gap-1">
                {['PDF','Excel','CSV','JSON'].map(f => (
                  <button key={f} onClick={() => setFmt(f)} className="btn btn-ghost flex-1 justify-center text-[11px]" style={fmt === f ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}}>{f}</button>
                ))}
              </div>
            </div>
          </div>
          <button className="btn btn-primary mt-5"><Icon name="sparkles" size={14} />Generate</button>
        </div>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-3">Scheduled Reports</div>
          {[
            { name: 'Weekly Soil Summary',   when: 'Every Monday 8:00am',  active: true },
            { name: 'Monthly Carbon Report', when: '1st of each month',    active: true },
            { name: 'Quarterly Fleet Report',when: 'First Tue of quarter', active: false },
          ].map(s => (
            <div key={s.name} className="flex items-center gap-3 p-3 rounded-lg bg-1 border b-border-soft mb-2">
              <div className="flex-1"><div className="text-[13px] font-semibold text-1">{s.name}</div><div className="text-[11px] text-mute">{s.when}</div></div>
              <div className="w-9 h-5 rounded-full relative cursor-pointer" style={{ background: s.active ? 'var(--green-1)' : 'var(--bg-3)', border: '1px solid var(--border)' }}>
                <span className="absolute top-0.5 w-3.5 h-3.5 rounded-full bg-2" style={{ left: s.active ? 18 : 2, transition: 'left .15s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card-flat overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Recent Reports</div>
        </div>
        <table>
          <thead><tr><th>Report</th><th>Type</th><th>Generated</th><th>Fields</th><th>Format</th><th>Size</th><th></th></tr></thead>
          <tbody>
            {REPORTS.map(r => (
              <tr key={r.name}>
                <td><div className="font-semibold text-1">{r.name}</div></td>
                <td><span className="pill pill-blue">{r.type}</span></td>
                <td className="text-mute">{r.date}</td>
                <td className="tabular-nums">{r.fields}</td>
                <td>{r.fmt}</td>
                <td className="text-mute">{r.size}</td>
                <td><button className="btn btn-ghost px-2 py-1 text-[11px]"><Icon name="download" size={12} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ------ Alerts ------
export function AlertsPage() {
  const sevColor = (s: string) => s === 'critical' ? 'var(--danger)' : s === 'warning' ? 'var(--warn)' : '#60A5FA';
  const sevBg = (s: string) => s === 'critical' ? 'color-mix(in oklab, var(--danger) 14%, transparent)' : s === 'warning' ? 'color-mix(in oklab, var(--warn) 14%, transparent)' : 'color-mix(in oklab, #60A5FA 12%, transparent)';
  return (
    <div className="fade-in">
      <PageHeader title="Alerts" subtitle="Active alerts across your fleet" actions={
        <button className="btn btn-ghost"><Icon name="bell-off" size={14} />Mute All</button>
      } />
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Critical"  value={3} sub="Requires immediate action" tone="red"   icon="alert-circle"  />
        <StatCard label="Warnings"  value={2} sub="Monitor closely"           tone="amber" icon="triangle-alert" />
        <StatCard label="Info"      value={1} sub="For your awareness"        tone="green" icon="info"           />
      </div>
      <div className="flex flex-col gap-3">
        {ALERTS.map((a, i) => (
          <div key={i} className="card p-4" style={{ borderColor: `color-mix(in oklab, ${sevColor(a.sev)} 40%, var(--border))` }}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: sevBg(a.sev), color: sevColor(a.sev) }}>
                <Icon name={a.sev === 'critical' ? 'alert-circle' : a.sev === 'warning' ? 'triangle-alert' : 'info'} size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[13px] font-semibold text-1">{a.title}</span>
                  <span className="pill text-[10px]" style={{ background: sevBg(a.sev), color: sevColor(a.sev), border: `1px solid color-mix(in oklab, ${sevColor(a.sev)} 30%, transparent)` }}>{a.sev}</span>
                  {a.resolved && <span className="pill pill-green">Resolved</span>}
                  <span className="text-[10.5px] text-mute ml-auto">{a.t}</span>
                </div>
                <div className="flex items-center gap-3 text-[12.5px] text-2">
                  {a.field !== '—' && <span className="font-medium">{a.field}</span>}
                  <span className="text-mute">{a.loc}</span>
                  <span className="text-3">{a.param}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {!a.resolved && <button className="btn btn-primary"><Icon name="check" size={13} />Resolve</button>}
                <button className="btn btn-ghost"><Icon name="external-link" size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ------ Compliance ------
export function CompliancePage() {
  return (
    <div className="fade-in">
      <PageHeader title="Compliance & Regulatory" subtitle="Framework coverage and filing status" actions={
        <button className="btn btn-primary"><Icon name="file-text" size={14} />Generate Report</button>
      } />
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Active Frameworks" value={5}    sub="Enrolled"               tone="green" icon="shield"    />
        <StatCard label="CSRD Readiness"    value="78%"  sub="ESRS E4 data coverage"  tone="green" icon="check-circle" />
        <StatCard label="Upcoming Deadline" value="49d"  sub="ACR Annual Monitoring"  tone="amber" icon="calendar"  />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Framework Status</div>
          <div className="flex flex-col gap-3">
            {FRAMEWORKS.map(f => (
              <div key={f.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-semibold text-1">{f.name}</span>
                    <span className="text-[11px] text-mute">{f.completeness}%</span>
                  </div>
                  <div className="meter"><i style={{ width: f.completeness + '%', background: f.color }} /></div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10.5px] text-mute">{f.region} · Next: {f.next}</span>
                    <StatusPill status={f.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Filing Deadlines</div>
          <div className="flex flex-col gap-3">
            {FILING_DEADLINES.map(d => (
              <div key={d.name} className="flex items-center gap-3 p-3 rounded-lg bg-1 border b-border-soft">
                <Icon name="calendar" size={16} className={d.state === 'amber' ? 'text-warn' : 'text-green-1'} />
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-1">{d.name}</div>
                  <div className="text-[11px] text-mute">{d.due}</div>
                </div>
                <span className={'pill ' + (d.state === 'amber' ? 'pill-amber' : 'pill-green')}>{d.state === 'amber' ? 'Due soon' : 'On track'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card-flat p-5 mb-5">
        <div className="text-sm font-semibold text-1 mb-4">Parameter Compliance Matrix</div>
        <div className="overflow-x-auto">
          <table style={{ minWidth: 600 }}>
            <thead>
              <tr>
                <th>Parameter</th>
                {['F-A7','F-B3','F-C12','F-D2','F-E9','F-G4','F-H1','F-K6','F-L11'].map(f => <th key={f}>{f}</th>)}
              </tr>
            </thead>
            <tbody>
              {PARAM_COMPLIANCE.map(([param, ...vals]) => (
                <tr key={param as string}>
                  <td className="font-medium text-2">{param}</td>
                  {(vals as number[]).map((v, i) => (
                    <td key={i} className="text-center">
                      <span className={v ? 'text-green-1' : 'text-danger'}>{v ? '✓' : '✗'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card-flat overflow-hidden">
        <div className="p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Audit Trail</div>
        </div>
        <table>
          <thead><tr><th>Timestamp</th><th>Event Type</th><th>Field</th><th>Parameter</th><th>Value</th><th>Status</th></tr></thead>
          <tbody>
            {AUDIT_TRAIL.map((a, i) => (
              <tr key={i}>
                <td className="mono text-[12px] text-mute">{a.ts}</td>
                <td className="text-2">{a.type}</td>
                <td>{a.field}</td>
                <td>{a.param}</td>
                <td className="tabular-nums">{a.value}</td>
                <td><StatusPill status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ------ Settings ------
export function SettingsPage() {
  return (
    <div className="fade-in">
      <PageHeader title="Settings" subtitle="Account and organization configuration" />
      <div className="grid grid-cols-2 gap-4">
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Organization</div>
          <div className="flex flex-col gap-3">
            {[['Organization Name','DDverse Initiatives'],['Plan','Pro'],['API Key','sk-live-••••••••••••'],['Time Zone','UTC+5:30 (IST)']].map(([l,v]) => (
              <div key={l} className="flex flex-col gap-1.5">
                <label className="text-[11px] text-mute uppercase tracking-wider">{l}</label>
                <input className="input" defaultValue={v} />
              </div>
            ))}
            <button className="btn btn-primary mt-2">Save Changes</button>
          </div>
        </div>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Notification Preferences</div>
          <div className="flex flex-col gap-3">
            {[['Critical alerts (pH, OC below threshold)',true],['Weekly soil health digest',true],['Device offline alerts',true],['Report generation complete',false],['Carbon credit updates',true]].map(([l,v]) => (
              <div key={l as string} className="flex items-center justify-between p-3 rounded-lg bg-1 border b-border-soft">
                <span className="text-[13px] text-1">{l as string}</span>
                <div className="w-9 h-5 rounded-full relative cursor-pointer" style={{ background: v ? 'var(--green-1)' : 'var(--bg-3)', border: '1px solid var(--border)' }}>
                  <span className="absolute top-0.5 w-3.5 h-3.5 rounded-full bg-2" style={{ left: v ? 18 : 2 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// suppress unused import warning
void MiniRing;
