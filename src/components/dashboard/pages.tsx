'use client';

import { useState } from 'react';
import { FarmProducts } from '../commerce/farm-products';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Icon, PageHeader, StatCard, StatusPill, HealthGauge } from './ui';
import {
  TEST_LOCATIONS, FIELDS, PARAMETERS, ACTIVITY, CARBON_TREND,
  PARAM_DISTRIBUTION, REGIONAL, TREND_12, RECOMMENDATIONS, COMPLIANCE_RECS,
  DEVICES, REPORTS, ALERTS, INSIGHTS_AI, FRAMEWORKS, FILING_DEADLINES,
  PARAM_COMPLIANCE, AUDIT_TRAIL, REPORT_TYPES,
} from '@/lib/data';

// ── USA Map ──────────────────────────────────────────────────────────────────
function USAMap() {
  const [hover, setHover] = useState<typeof TEST_LOCATIONS[0] | null>(null);
  const statusColor = (s: string) => s === 'healthy' ? 'var(--green-1)' : s === 'moderate' ? 'var(--warn)' : 'var(--danger)';
  const usaPath = "M5,26 L10,18 L18,16 L24,18 L31,16 L40,17 L47,18 L52,17 L60,17 L70,18 L76,17 L85,18 L92,20 L96,24 L96,30 L94,33 L90,34 L86,36 L84,40 L86,44 L83,48 L80,50 L78,54 L72,60 L66,66 L60,72 L55,76 L48,78 L42,78 L36,74 L30,68 L24,62 L18,55 L13,48 L8,40 L5,33 Z";
  return (
    <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
      <div className="absolute inset-0 rounded-xl map-bg overflow-hidden border b-border" />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="var(--border)" strokeWidth="0.15" />
          </pattern>
        </defs>
        <rect width="100" height="80" fill="url(#grid)" opacity="0.5" />
        <path d={usaPath} fill="color-mix(in oklab, var(--green-1) 8%, transparent)" stroke="var(--green-1)" strokeOpacity="0.5" strokeWidth="0.25" />
        <path d={usaPath} fill="color-mix(in oklab, var(--green-1) 6%, transparent)" opacity="0.6" />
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
          <button className="text-[12px] text-green-1 hover:underline">View All →</button>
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

// ── Overview ─────────────────────────────────────────────────────────────────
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
        <StatCard label="Active Fields"     value="24"     sub="Across 6 states"         icon="layout-grid"    tone="green" />
        <StatCard label="Samples Today"     value="48"     sub="↑ 12 from yesterday"     icon="arrow-up-right" tone="green" />
        <StatCard label="Soil Health Index" value="78"     sub="Good"                    icon="leaf"           tone="green" />
        <StatCard label="Devices Online"    value="19/24"  sub="5 offline"               icon="triangle-alert" tone="amber" />
        <StatCard label="CSRD Readiness"    value="78%"    sub="ESRS E4 data coverage"   icon="shield"         tone="green" />
        <StatCard label="Carbon Credits"    value="1,240t" sub="Est. $24,800 value"       icon="leaf"           tone="gold"  />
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
            <div className="text-sm font-semibold text-1">Key Parameter Readings</div>
            <span className="text-[11px] text-mute">Field A7 · Chicago</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {[
              { name: 'pH',             value: '6.4',       icon: 'flask-conical', status: 'Optimal' },
              { name: 'Organic Carbon', value: '2.4%',      icon: 'leaf',          status: 'High'    },
              { name: 'NPK',            value: '24-18-12',  icon: 'sprout',        status: 'Optimal' },
              { name: 'EC',             value: '0.62 dS/m', icon: 'zap',           status: 'Good'    },
            ].map(p => (
              <div key={p.name} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-1 border b-border-soft">
                <Icon name={p.icon} size={15} className="text-green-1" />
                <div className="text-[13px] text-1 flex-1">{p.name}</div>
                <div className="text-[13px] font-semibold text-1 tabular-nums">{p.value}</div>
                <StatusPill status={p.status} />
              </div>
            ))}
          </div>
          <button className="text-[12px] text-green-1 mt-3 hover:underline self-start">View all 16 parameters →</button>
        </div>
      </div>

      <div className="card-flat p-4 mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-semibold text-1">Active Filings</div>
          <button className="text-[11px] text-green-1 hover:underline">View All in Compliance →</button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { name: 'CSRD',      due: 'Dec 31, 2026', status: 'Optimal'   },
            { name: 'ACR',       due: 'Mar 31, 2027', status: 'Optimal'   },
            { name: 'Verra VCS', due: 'Aug 15, 2026', status: 'Pending'   },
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
            <span className="pill" style={{ background: 'color-mix(in oklab, var(--gold) 16%, transparent)', color: 'var(--gold)', borderColor: 'color-mix(in oklab, var(--gold) 35%, transparent)' }}>
              <Icon name="trending-up" size={11} /> +167% improvement
            </span>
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
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,3]} ticks={[0,1,2,3]} tickFormatter={(v: number) => v + '%'} />
                <RTooltip />
                <Area type="monotone" dataKey="oc" stroke="var(--gold)" strokeWidth={2.5} fill="url(#oc)" dot={{ fill: 'var(--gold)', r: 5, strokeWidth: 2, stroke: 'var(--bg-2)' }} activeDot={{ r: 7 }} isAnimationActive />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card-flat p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-1">Recent Activity</div>
            <button className="text-[11px] text-mute hover:text-1">View all</button>
          </div>
          <div className="flex flex-col">
            {ACTIVITY.map((a, i) => {
              const iconMap: Record<string, string> = { test: 'check-circle-2', alert: 'triangle-alert', device: 'cpu', report: 'file-text', field: 'map-pin' };
              const tone = a.tone === 'red' ? 'var(--danger)' : a.tone === 'green' ? 'var(--green-1)' : 'var(--text-mute)';
              return (
                <div key={i} className="flex gap-3 py-2.5" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border-soft)' }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-1)', color: tone, border: '1px solid var(--border)' }}>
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

// ── Fields ────────────────────────────────────────────────────────────────────
export function FieldsPage() {
  const [selected, setSelected] = useState(FIELDS[0]);
  const healthColor = (s: number) => s >= 80 ? 'pill-green' : s >= 65 ? 'pill-amber' : 'pill-red';
  const statusColor = (st: string) => ({ Active: 'pill-green', Moderate: 'pill-amber', Attention: 'pill-red' } as Record<string, string>)[st] || 'pill-green';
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
                  <tr key={f.id} onClick={() => setSelected(f)} style={selected.id === f.id ? { background: 'color-mix(in oklab, var(--green-1) 8%, transparent)' } : {}}>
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
                        <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="file-text" size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between p-3 border-t b-border-soft bg-1 text-[12px] text-mute">
            <div>Showing 1–12 of 24</div>
            <div className="flex items-center gap-1">
              <button className="btn btn-ghost px-2 py-1"><Icon name="chevron-left" size={14} /></button>
              <button className="btn btn-ghost px-2 py-1" style={{ borderColor: 'var(--green-1)', color: 'var(--green-1)' }}>1</button>
              <button className="btn btn-ghost px-2 py-1">2</button>
              <button className="btn btn-ghost px-2 py-1"><Icon name="chevron-right" size={14} /></button>
            </div>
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
          <div className="text-[11px] uppercase tracking-wider text-mute mt-5 mb-2">16 Parameters</div>
          <div className="scroll-y" style={{ maxHeight: 360 }}>
            {PARAMETERS.map(p => {
              const okColor = p.status === 'Low' ? 'var(--warn)' : 'var(--green-1)';
              return (
                <div key={p.name} className="flex items-center gap-3 py-2 border-b b-border-soft">
                  <div className="flex-1">
                    <div className="text-[13px] text-1">{p.name}</div>
                    <div className="text-[10.5px] text-mute">Optimal {p.optimal}{p.unit && ' ' + p.unit}</div>
                  </div>
                  <div className="w-20 meter"><i style={{ width: (p.status === 'Low' ? 35 : 78) + '%', background: okColor }} /></div>
                  <div className="w-16 text-right text-[12.5px] font-semibold text-1 tabular-nums">{p.value}{p.unit && <span className="text-mute font-normal text-[10px] ml-0.5">{p.unit}</span>}</div>
                </div>
              );
            })}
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

// ── Insights ──────────────────────────────────────────────────────────────────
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
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold text-1">Zinc</div>
            <div className="text-sm text-warn">67% of fields</div>
          </div>
          <div className="text-[12px] text-mute mt-2">Foliar zinc application recommended across Texas and Tennessee fields.</div>
        </div>
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Best Performing Region</div>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold text-1">Midwest</div>
            <div className="text-sm text-green-1">Avg 84</div>
          </div>
          <div className="text-[12px] text-mute mt-2">Up from 78 last season. Cover-crop adoption paying off.</div>
        </div>
        <div className="card p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Carbon Sequestration</div>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold text-1 tabular-nums">1,240</div>
            <div className="text-sm text-3">tCO₂e this season</div>
          </div>
          <div className="text-[12px] text-mute mt-2">On track for MRV-grade verification by Season 6.</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-1">Parameter Status Across All Fields</div>
          <div className="text-[11px] text-mute mb-4">Optimal · Moderate · Deficient distribution per parameter</div>
          <div style={{ height: 360 }}>
            <ResponsiveContainer>
              <BarChart data={PARAM_DISTRIBUTION} layout="vertical" margin={{ left: 4, right: 16 }} barCategoryGap={4}>
                <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" tick={{ fill: 'var(--text-3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => v + '%'} />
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
          <div className="text-sm font-semibold text-1 mb-1">Regional Performance Comparison</div>
          <div className="text-[11px] text-mute mb-4">Average soil health score, current vs previous season</div>
          <div style={{ height: 360 }}>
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
              <button key={r} onClick={() => setRange(r)} className="btn btn-ghost px-2.5 py-1 text-[11px]" style={range===r ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}}>{r}</button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          {([
            { k: 'pH'  as const, label: 'pH',             color: 'var(--green-1)' },
            { k: 'oc'  as const, label: 'Organic Carbon', color: 'var(--gold)'    },
            { k: 'npk' as const, label: 'NPK Composite',  color: '#60A5FA'        },
          ]).map(l => (
            <button key={l.k} onClick={() => setTrendsOn(s => ({ ...s, [l.k]: !s[l.k] }))} className="flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md bg-1 border b-border" style={{ opacity: trendsOn[l.k] ? 1 : 0.45 }}>
              <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />{l.label}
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
                <circle cx="40" cy="40" r="32" stroke="var(--green-1)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={csrdC} strokeDashoffset={csrdC - (csrdR/100)*csrdC} transform="rotate(-90 40 40)" />
                <text x="40" y="40" dominantBaseline="central" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--text-1)">{csrdR}</text>
                <text x="40" y="54" dominantBaseline="central" textAnchor="middle" fontSize="8" fill="var(--text-mute)">/ 100</text>
              </svg>
              <div className="flex-1">
                <div className="text-[12px] text-2 leading-snug">Your Soilo data covers 78% of ESRS E4 requirements.</div>
                <div className="text-[11px] text-green-1 mt-2">3 parameters need more frequent testing for 95% readiness.</div>
              </div>
            </div>
            <button className="btn btn-ghost w-full justify-center mt-4">View Gaps</button>
          </div>
          <div className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-3">Carbon Credit Potential</div>
            <div className="text-3xl font-bold text-1 tabular-nums leading-none">1,240<span className="text-base text-3 font-normal ml-1">tCO₂e</span></div>
            <div className="text-[12px] text-2 mt-2">Estimated sequestration across enrolled fields this season</div>
            <div className="mt-3 px-3 py-2 rounded-lg" style={{ background: 'color-mix(in oklab, var(--gold) 14%, transparent)', border: '1px solid color-mix(in oklab, var(--gold) 32%, transparent)' }}>
              <div className="text-[11px] text-mute">Credit value estimate</div>
              <div className="text-base font-bold text-gold tabular-nums">$24,800<span className="text-[11px] text-3 font-normal ml-1">at $20/t</span></div>
            </div>
            <button className="btn btn-primary w-full justify-center mt-4"><Icon name="file-text" size={13} />Generate MRV Report</button>
          </div>
          <div className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-3">MRV Data Quality Index</div>
            <div className="text-3xl font-bold text-1 tabular-nums leading-none">91%</div>
            <div className="text-[12px] text-2 mt-2">Geo-tagging completeness · frequency · coverage</div>
            <div className="mt-3 flex flex-col gap-1.5">
              {([['Geo-tagging', 100], ['Frequency', 87], ['Coverage', 91]] as [string, number][]).map(([l, v]) => (
                <div key={l}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-3">{l}</span><span className="text-1 tabular-nums">{v}%</span>
                  </div>
                  <div className="meter mt-0.5"><i style={{ width: v + '%' }} /></div>
                </div>
              ))}
            </div>
            <button className="btn btn-ghost w-full justify-center mt-4">View Full Audit Trail</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Recommendations ───────────────────────────────────────────────────────────
export function RecommendationsPage() {
  const [mode, setMode] = useState('Agronomic');
  const urgencyPill = (u: string) => u === 'High' ? 'pill-red' : u === 'Medium' ? 'pill-amber' : 'pill-green';
  const summary = [
    { name: 'Applied',   value: 40, color: 'var(--green-1)'   },
    { name: 'Pending',   value: 35, color: 'var(--warn)'      },
    { name: 'Dismissed', value: 25, color: 'var(--text-mute)' },
  ];
  const list = mode === 'Agronomic' ? RECOMMENDATIONS : COMPLIANCE_RECS;
  return (
    <div className="fade-in">
      <FarmProducts />
      <PageHeader title="SoiloRx AI Recommendations" subtitle="Auto-generated, field-specific actions" actions={
        <button className="btn btn-ghost"><Icon name="filter" size={14} />Customize</button>
      } />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1 p-1 bg-1 rounded-lg border b-border">
          {['Agronomic','Compliance-Driven'].map(m => (
            <button key={m} onClick={() => setMode(m)} className="px-3 py-1.5 rounded-md text-[12.5px]" style={mode === m ? { background: 'var(--bg-3)', color: 'var(--text-1)' } : { color: 'var(--text-3)' }}>
              <span className="inline-flex items-center gap-1.5"><Icon name={m === 'Agronomic' ? 'sprout' : 'shield'} size={12} />{m}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <select className="input"><option>All Crops</option></select>
          <select className="input"><option>All Urgencies</option></select>
          <select className="input"><option>All Regions</option></select>
          <select className="input"><option>All Statuses</option></select>
        </div>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="flex flex-col gap-3">
          {list.map(r => (
            <div key={r.id} className="card p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>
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
                    <div className="flex items-center gap-1.5"><Icon name="trending-up" size={13} className="text-green-1" /><span className="text-mute">Yield impact</span><span className="font-semibold text-1">{r.yield}</span></div>
                    <div className="flex items-center gap-1.5"><Icon name="dollar-sign" size={13} className="text-3" /><span className="text-mute">Cost</span><span className="font-semibold text-1">{r.cost}</span></div>
                    <div className="ml-auto"><StatusPill status={r.status} /></div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn btn-primary"><Icon name="check" size={13} />Mark as Applied</button>
                    <button className="btn btn-ghost"><Icon name="x" size={13} />Dismiss</button>
                    <button className="btn btn-ghost ml-auto"><Icon name="external-link" size={13} />Open field</button>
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
            <button className="btn btn-primary w-full mt-4 justify-center">Implement All Pending</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Fleet ─────────────────────────────────────────────────────────────────────
export function FleetPage() {
  return (
    <div className="fade-in">
      <PageHeader title="Device Fleet Management" subtitle="24 Soilo Essence & Scout devices in the field" actions={
        <button className="btn btn-primary"><Icon name="plus" size={14} />Register Device</button>
      } />
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[
          { label: 'Total Devices',    value: 24,      sub: 'Provisioned',     tone: 'green' as const, icon: 'cpu'           },
          { label: 'Online',           value: 19,      sub: 'Healthy',         tone: 'green' as const, icon: 'wifi'          },
          { label: 'Offline',          value: 5,       sub: 'Investigate',     tone: 'red'   as const, icon: 'wifi-off'      },
          { label: 'Tests Today',      value: 48,      sub: '↑ 12 from yest.', tone: 'green' as const, icon: 'flask-conical' },
          { label: 'Tests this Month', value: '1,247', sub: 'On pace',         tone: 'green' as const, icon: 'calendar'      },
        ].map(c => <StatCard key={c.label} label={c.label} value={c.value} sub={c.sub} icon={c.icon} tone={c.tone} />)}
      </div>
      <div className="grid grid-cols-4 gap-3 mb-5">
        {DEVICES.slice(0, 12).map(d => (
          <div key={d.id} className="card p-3" style={!d.online ? { borderColor: 'color-mix(in oklab, var(--danger) 45%, transparent)', opacity: 0.7 } : {}}>
            <div className="rounded-lg flex items-center justify-center mb-3" style={{ height: 80, background: 'var(--bg-1)', border: '1px dashed var(--border)' }}>
              <Icon name={d.sku.includes('Essence') ? 'cylinder' : 'cpu'} size={28} className="text-3" />
            </div>
            <div className="flex items-center justify-between">
              <div className="font-semibold text-1 text-[13.5px] mono">{d.id}</div>
              <span className="flex items-center gap-1 text-[10.5px]" style={{ color: !d.online ? 'var(--danger)' : 'var(--green-1)' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} />{!d.online ? 'Offline' : 'Online'}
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
        ))}
      </div>
      <div className="card-flat p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm font-semibold text-1">Device Activity Timeline</div>
            <div className="text-[11px] text-mute">Test volume per device, last 7 days</div>
          </div>
          <div className="flex items-center gap-2 text-[10.5px] text-mute">
            <span>Less</span>
            {[0,1,2,3,4].map(i => <span key={i} className={'w-3 h-3 rounded-sm heat-'+i} />)}
            <span>More</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="grid items-center text-[10.5px] text-mute" style={{ gridTemplateColumns: '110px repeat(7, 1fr)' }}>
            <span></span>
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d} className="text-center">{d}</span>)}
          </div>
          {DEVICES.slice(0, 10).map((d, idx) => (
            <div key={d.id} className="grid items-center" style={{ gridTemplateColumns: '110px repeat(7, 1fr)', gap: 4 }}>
              <span className="mono text-[11px] text-2 truncate">{d.id}</span>
              {[0,1,2,3,4,5,6].map(day => {
                const seed = (idx * 17 + day * 11) % 11;
                const heat = d.online ? Math.min(4, Math.max(0, Math.floor(seed / 2.5))) : 0;
                return <div key={day} className={'heat-' + heat} style={{ height: 18, borderRadius: 4 }} />;
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Reports ───────────────────────────────────────────────────────────────────
export function ReportsPage({ preselectedType }: { preselectedType?: string }) {
  const [fmt, setFmt] = useState('PDF');
  const [framework, setFramework] = useState('All Frameworks');
  const [reportType, setReportType] = useState(preselectedType || REPORT_TYPES[0]);
  const fmtIcon = (f: string) => f === 'PDF' ? 'file-text' : f === 'Excel' ? 'sheet' : f === 'CSV' ? 'file' : f === 'XBRL' ? 'code' : 'braces';
  const fwMap: Record<string, string> = { 'Carbon MRV Report': 'Verra VCS', 'Soil Health Summary': 'Internal', 'Parameter Analysis': 'CSRD/ESRS' };
  return (
    <div className="fade-in">
      <PageHeader title="Reports & Exports" subtitle="Generate, download, and schedule reports" actions={
        <>
          <button className="btn btn-ghost"><Icon name="download" size={14} />Export All</button>
          <button className="btn btn-primary"><Icon name="sparkles" size={14} />Generate Report</button>
        </>
      } />
      <div className="card-flat p-4 mb-4">
        <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Business Model Context</div>
        <div className="flex gap-2 flex-wrap">
          {['Device + SaaS','Carbon MRV','CSRD Supply Chain','Corporate Pilot'].map(t => (
            <span key={t} className="pill pill-green">{t}</span>
          ))}
        </div>
      </div>
      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-1">Generate Report</div>
          <div className="text-[11px] text-mute mb-4">Pick a report type, framework, date range, and fields to include</div>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-mute">Report Type</span>
              <select className="input" value={reportType} onChange={e => setReportType(e.target.value)}>
                {REPORT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-mute">Compliance Framework</span>
              <select className="input" value={framework} onChange={e => setFramework(e.target.value)}>
                {['All Frameworks','CSRD/ESRS','Carbon Registries','US Federal','UK/EU Government','Internal'].map(o => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-mute">Date Range</span>
              <select className="input"><option>Last 30 days</option><option>This quarter</option><option>This year</option><option>Custom…</option></select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] text-mute">Fields</span>
              <select className="input"><option>All 24 fields</option><option>Midwest only</option><option>South only</option></select>
            </label>
            <div className="flex flex-col gap-1.5 col-span-2">
              <span className="text-[11px] text-mute">Export Format</span>
              <div className="flex gap-2">
                {['PDF','Excel','CSV','XBRL','JSON'].map(f => {
                  const disabled = f === 'XBRL';
                  return (
                    <button key={f} disabled={disabled} title={disabled ? 'Coming Soon' : ''} onClick={() => !disabled && setFmt(f)} className="btn btn-ghost flex-1 justify-center" style={{ ...(fmt===f && !disabled ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}), opacity: disabled ? 0.45 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
                      <Icon name={fmtIcon(f)} size={13} />{f}{disabled && <span className="text-[9px] ml-1">soon</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <button className="btn btn-primary mt-5"><Icon name="sparkles" size={14} />Generate Report</button>
        </div>
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-3">Scheduled Reports</div>
          <div className="flex flex-col gap-2">
            {[
              { name: 'Weekly Soil Summary',    when: 'Every Monday 8:00am',      active: true  },
              { name: 'Monthly Carbon Report',  when: '1st of each month',        active: true  },
              { name: 'Quarterly Fleet Report', when: 'First Tuesday of quarter', active: false },
            ].map(s => (
              <div key={s.name} className="flex items-center gap-3 p-3 rounded-lg bg-1 border b-border-soft">
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-1">{s.name}</div>
                  <div className="text-[11px] text-mute">{s.when}</div>
                </div>
                <button className="p-1.5 rounded hover:bg-3 text-mute"><Icon name="pencil" size={13} /></button>
                <div className="w-9 h-5 rounded-full relative cursor-pointer" style={{ background: s.active ? 'var(--green-1)' : 'var(--bg-3)', border: '1px solid var(--border)' }}>
                  <span className="absolute top-0.5 w-3.5 h-3.5 rounded-full bg-2" style={{ left: s.active ? 18 : 2, transition: 'left .15s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card-flat overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Recent Reports</div>
          <button className="text-[12px] text-mute hover:text-1">View all →</button>
        </div>
        <table>
          <thead>
            <tr><th>Report</th><th>Type</th><th>Framework</th><th>Generated</th><th>Fields</th><th>Format</th><th>Size</th><th></th></tr>
          </thead>
          <tbody>
            {REPORTS.map(r => (
              <tr key={r.name}>
                <td><div className="font-semibold text-1">{r.name}</div></td>
                <td className="text-2">{r.type}</td>
                <td className="text-3 text-[12px]">{fwMap[r.type] || '—'}</td>
                <td className="text-mute">{r.date}</td>
                <td className="tabular-nums">{r.fields}</td>
                <td><span className="pill" style={{ background: 'var(--bg-1)', color: 'var(--text-3)', border: '1px solid var(--border)' }}><Icon name={fmtIcon(r.fmt)} size={11} />{r.fmt}</span></td>
                <td className="text-mute">{r.size}</td>
                <td>
                  <div className="flex gap-1 text-mute">
                    <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="download" size={14} /></button>
                    <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="share-2" size={14} /></button>
                    <button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="trash-2" size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Alerts ────────────────────────────────────────────────────────────────────
export function AlertsPage() {
  const [tab, setTab] = useState('All');
  const sevPill = (s: string) => s === 'critical' ? 'pill-red' : s === 'warning' ? 'pill-amber' : 'pill-blue';
  const sevIcon = (s: string) => s === 'critical' ? 'triangle-alert' : s === 'warning' ? 'alert-circle' : 'info';
  const tabs = ['All','Critical','Warning','Info','Resolved'];
  const filtered = ALERTS.filter(a => {
    if (tab === 'All') return true;
    if (tab === 'Resolved') return a.resolved;
    return a.sev === tab.toLowerCase() && !a.resolved;
  });
  return (
    <div className="fade-in">
      <PageHeader title="Alerts & Notifications" subtitle={`${ALERTS.filter(a=>!a.resolved).length} active · ${ALERTS.filter(a=>a.resolved).length} resolved`} actions={
        <button className="btn btn-ghost"><Icon name="check-check" size={14} />Mark all read</button>
      } />
      <div className="grid gap-4" style={{ gridTemplateColumns: '7fr 3fr' }}>
        <div>
          <div className="flex items-center gap-1 mb-3 p-1 bg-1 rounded-lg border b-border w-fit">
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)} className="px-3 py-1.5 rounded-md text-[12.5px]" style={tab === t ? { background: 'var(--bg-3)', color: 'var(--text-1)' } : { color: 'var(--text-3)' }}>{t}</button>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            {filtered.map((a, i) => (
              <div key={i} className="card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-none" style={{
                  background: a.sev === 'critical' ? 'color-mix(in oklab, var(--danger) 18%, transparent)' : a.sev === 'warning' ? 'color-mix(in oklab, var(--warn) 18%, transparent)' : 'color-mix(in oklab, #60A5FA 18%, transparent)',
                  color: a.sev === 'critical' ? 'var(--danger)' : a.sev === 'warning' ? 'var(--warn)' : '#60A5FA',
                }}>
                  <Icon name={sevIcon(a.sev)} size={17} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[13.5px] font-semibold text-1">{a.title}</span>
                    <span className={'pill ' + sevPill(a.sev)}>{a.sev}</span>
                    {a.resolved && <StatusPill status="Optimal" />}
                  </div>
                  <div className="text-[12px] text-2">{a.field !== '—' && <span className="mono">{a.field} · </span>}{a.loc} · {a.param}</div>
                  <div className="text-[11px] text-mute mt-1">{a.t}</div>
                </div>
                <div className="flex gap-2 flex-none">
                  <button className="btn btn-ghost">View Field</button>
                  {!a.resolved && <button className="btn btn-primary"><Icon name="check" size={13} />Resolve</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-flat p-5 self-start">
          <div className="text-sm font-semibold text-1 mb-1">Alert Settings</div>
          <div className="text-[11px] text-mute mb-4">Thresholds and notification channels</div>
          <div className="flex flex-col gap-2">
            {[
              { name: 'pH threshold',       min: '6.0', max: '7.5' },
              { name: 'Organic Carbon',      min: '1.5', max: '—'   },
              { name: 'NPK composite',       min: '50',  max: '—'   },
              { name: 'EC',                  min: '0.4', max: '0.8' },
              { name: 'Device offline',      min: '6h',  max: '—'   },
              { name: 'Weather risk',        min: '—',   max: '—'   },
              { name: 'CSRD data gap',       min: '30d', max: '—'   },
              { name: 'MRV frequency',       min: '90d', max: '—'   },
              { name: 'Pilot report ready',  min: '—',   max: '—'   },
              { name: 'Compliance deadline', min: '30d', max: '7d'  },
            ].map((s, idx) => (
              <div key={s.name} className="p-3 rounded-lg bg-1 border b-border-soft">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12.5px] text-1 font-medium">{s.name}</span>
                  <div className="w-9 h-5 rounded-full relative cursor-pointer" style={{ background: idx % 5 === 4 ? 'var(--bg-3)' : 'var(--green-1)', border: '1px solid var(--border)' }}>
                    <span className="absolute top-0.5 w-3.5 h-3.5 rounded-full bg-2" style={{ left: idx % 5 === 4 ? 2 : 18 }} />
                  </div>
                </div>
                <div className="flex gap-2">
                  <input className="input w-full text-[11px]" placeholder="Min" defaultValue={s.min} />
                  <input className="input w-full text-[11px]" placeholder="Max" defaultValue={s.max} />
                </div>
              </div>
            ))}
          </div>
          <div className="divider my-4" />
          <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Channels</div>
          {['Email','SMS','WhatsApp'].map((c, i) => (
            <div key={c} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-2 text-[13px] text-1">
                <Icon name={c==='Email'?'mail':c==='SMS'?'message-square':'message-circle'} size={14} className="text-3" />{c}
              </div>
              <div className="w-9 h-5 rounded-full relative cursor-pointer" style={{ background: i < 2 ? 'var(--green-1)' : 'var(--bg-3)', border: '1px solid var(--border)' }}>
                <span className="absolute top-0.5 w-3.5 h-3.5 rounded-full bg-2" style={{ left: i < 2 ? 18 : 2 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Settings ──────────────────────────────────────────────────────────────────
export function SettingsPage() {
  const [tab, setTab] = useState('Profile');
  const tabs = ['Profile','Organisation','Devices','Notifications','Integrations','Billing'];
  return (
    <div className="fade-in">
      <PageHeader title="Settings" subtitle="Manage your account, organisation, and integrations" />
      <div className="flex items-center gap-1 mb-5 border-b b-border">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className="px-3 py-2.5 text-[13px]" style={tab === t ? { color: 'var(--text-1)', borderBottom: '2px solid var(--green-1)', marginBottom: -1 } : { color: 'var(--text-3)' }}>{t}</button>
        ))}
      </div>

      {tab === 'Profile' && (
        <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 2fr' }}>
          <div className="card-flat p-5 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>DD</div>
            <button className="btn btn-ghost mt-4"><Icon name="upload" size={13} />Upload photo</button>
            <div className="text-[11px] text-mute mt-3 text-center">PNG, JPG up to 2MB</div>
          </div>
          <div className="card-flat p-5">
            <div className="grid grid-cols-2 gap-4">
              {[['Full Name','Divyansh Dwivedi'],['Email','divyansh@ddverse.in'],['Phone','+91 98xxx 99xxx'],['Role','Founder & CEO'],['Timezone','America/Chicago (CDT)'],['Language','English (US)']].map(([l,v]) => (
                <label key={l} className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-mute">{l}</span>
                  <input className="input" defaultValue={v} />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <button className="btn btn-ghost">Cancel</button>
              <button className="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {tab === 'Organisation' && (
        <div className="grid gap-4">
          <div className="card-flat p-5">
            <div className="grid grid-cols-2 gap-4">
              {[['Organisation Name','DDverse Initiatives Pvt Ltd'],['Website','soilo.com'],['Headquarters','Chicago, IL'],['Founded','2024']].map(([l,v]) => (
                <label key={l} className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-mute">{l}</span>
                  <input className="input" defaultValue={v} />
                </label>
              ))}
            </div>
          </div>
          <div className="card-flat p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm font-semibold text-1">Pro Plan</div>
                <div className="text-[11px] text-mute">Renews on May 28, 2026</div>
              </div>
              <button className="btn btn-ghost">Manage</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[['Devices','24 / 50'],['Tests this month','1,247 / 5,000'],['Team members','3 / 10']].map(([l,v]) => (
                <div key={l}>
                  <div className="text-[11px] text-mute">{l}</div>
                  <div className="text-sm font-semibold text-1 tabular-nums">{v}</div>
                  <div className="meter mt-1.5"><i style={{ width: '48%' }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-flat overflow-hidden">
            <div className="p-4 border-b b-border-soft bg-1 flex items-center justify-between">
              <div className="text-sm font-semibold text-1">Team Members</div>
              <button className="btn btn-primary"><Icon name="user-plus" size={13} />Invite</button>
            </div>
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {[['Divyansh Dwivedi','divyansh@ddverse.in','Founder & CEO'],['Ananya Mehta','ananya@ddverse.in','Head of Agronomy'],['Vikram Singh','vikram@ddverse.in','Field Ops Lead']].map(r => (
                  <tr key={r[0]}>
                    <td><div className="font-semibold text-1">{r[0]}</div></td>
                    <td className="text-2">{r[1]}</td>
                    <td>{r[2]}</td>
                    <td><StatusPill status="Active" /></td>
                    <td className="text-mute"><button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="more-horizontal" size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'Devices' && (
        <div className="card-flat p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-1">Devices</div>
              <div className="text-[11px] text-mute">Firmware status across the fleet</div>
            </div>
            <button className="btn btn-primary"><Icon name="plus" size={13} />Register Device</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{sku:'Soilo Essence',fw:'3.4.1',count:14,latest:true},{sku:'Soilo Scout',fw:'2.8.0',count:10,latest:false},{sku:'Soilo Scout',fw:'2.9.0',count:0,latest:true}].map((d,i) => (
              <div key={i} className="card p-4">
                <div className="text-[11px] text-mute">{d.sku}</div>
                <div className="text-sm font-semibold text-1 mono">Firmware v{d.fw}</div>
                <div className="text-[12px] text-3 mt-1">{d.count} device(s)</div>
                <div className="mt-3">{d.latest ? <span className="pill pill-green">Latest</span> : <span className="pill pill-amber">Update available</span>}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Notifications' && (
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-1">Notification Preferences</div>
          <div className="text-[11px] text-mute mb-4">Granular control over what reaches your inbox</div>
          {['New soil test completed','High-severity alerts','Recommendation issued','Device offline > 6h','Weekly digest','Monthly carbon report','Plan & billing updates'].map((n,i) => (
            <div key={n} className="flex items-center gap-4 py-3 border-b b-border-soft">
              <div className="flex-1 text-[13px] text-1">{n}</div>
              {['Email','SMS','Push'].map((c,j) => (
                <div key={c} className="flex items-center gap-2 text-[11px] text-3 w-20">
                  <div className="w-8 h-4 rounded-full relative" style={{ background: (i+j)%2===0 ? 'var(--green-1)' : 'var(--bg-3)', border: '1px solid var(--border)' }}>
                    <span className="absolute top-0.5 w-3 h-3 rounded-full bg-2" style={{ left: (i+j)%2===0 ? 16 : 1 }} />
                  </div>
                  {c}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 'Integrations' && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { n:'Salesforce',             desc:'Sync field data to CRM',                                              on:true,  i:'cloud'    },
            { n:'HubSpot',                desc:'Pipe leads & alerts',                                                 on:false, i:'cloud'    },
            { n:'Zapier',                 desc:'6,000+ app automations',                                              on:true,  i:'zap'      },
            { n:'Google Sheets',          desc:'Stream test data to sheet',                                           on:true,  i:'sheet'    },
            { n:'AWS S3',                 desc:'Archive raw test data',                                               on:false, i:'database' },
            { n:'API Access',             desc:'Programmatic data access',                                            on:true,  i:'code'     },
            { n:'ESG Reporting Platform', desc:'Export CSRD-ready soil data directly to your ESG reporting platform', on:false, i:'shield'   },
            { n:'Verra Registry',         desc:'Submit MRV data directly to Verra VCS carbon registry',              on:false, i:'leaf'     },
            { n:'Gold Standard Registry', desc:'Submit verified soil carbon data to Gold Standard',                   on:false, i:'leaf'     },
          ].map(int => (
            <div key={int.n} className="card p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--bg-1)', border: '1px solid var(--border)' }}>
                  <Icon name={int.i} size={18} className="text-3" />
                </div>
                <div className="flex-1">
                  <div className="text-[13.5px] font-semibold text-1">{int.n}</div>
                  <div className="text-[11.5px] text-mute">{int.desc}</div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                {int.on ? <StatusPill status="Active" /> : <span className="pill" style={{ background: 'var(--bg-1)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>Disconnected</span>}
                <button className="btn btn-ghost">{int.on ? 'Manage' : 'Connect'}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Billing' && (
        <div className="grid gap-4">
          <div className="card-flat p-5 flex items-center gap-6">
            <div className="flex-1">
              <div className="text-[11px] uppercase tracking-wider text-mute">Current Plan</div>
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-1">Pro Plan</div>
                <div className="text-[13px] text-3">$299 / month</div>
              </div>
              <div className="text-[11.5px] text-mute mt-1">Renews May 28, 2026 · Card ending 4288</div>
            </div>
            <button className="btn btn-ghost">Change Plan</button>
            <button className="btn btn-primary">Update Payment</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[['Devices','24','50'],['Tests this month','1,247','5,000'],['Team members','3','10']].map(([l,a,b]) => (
              <div key={l} className="card p-4">
                <div className="text-[11px] text-mute">{l}</div>
                <div className="text-xl font-bold text-1 tabular-nums">{a} <span className="text-3 text-sm font-normal">/ {b}</span></div>
                <div className="meter mt-2"><i style={{ width: Math.round(parseFloat(a.replace(',',''))/parseFloat(b.replace(',',''))*100) + '%' }} /></div>
              </div>
            ))}
          </div>
          <div className="card-flat overflow-hidden">
            <div className="p-4 border-b b-border-soft bg-1 text-sm font-semibold text-1">Invoice History</div>
            <table>
              <thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {[['INV-2026-004','Apr 28, 2026','$299.00'],['INV-2026-003','Mar 28, 2026','$299.00'],['INV-2026-002','Feb 28, 2026','$299.00'],['INV-2026-001','Jan 28, 2026','$299.00']].map(r => (
                  <tr key={r[0]}>
                    <td className="mono">{r[0]}</td>
                    <td className="text-2">{r[1]}</td>
                    <td className="font-semibold tabular-nums">{r[2]}</td>
                    <td><StatusPill status="Optimal" /></td>
                    <td className="text-mute"><button className="p-1.5 rounded hover:bg-3 hover:text-1"><Icon name="download" size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Compliance ────────────────────────────────────────────────────────────────
export function CompliancePage() {
  const months = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'];
  const stateColor = (s: string) => s === 'red' ? 'var(--danger)' : s === 'amber' ? 'var(--warn)' : 'var(--green-1)';
  const regionPill = (r: string) => r === 'EU' ? 'pill-blue' : r === 'UK' ? 'pill-amber' : 'pill-green';
  const headers = ['ESRS E1','ESRS E2','ESRS E4','Verra','ACR','CAR','CAP','SFI','USDA'];
  return (
    <div className="fade-in">
      <PageHeader title="Compliance and Regulatory Reporting" subtitle="Track frameworks, deadlines, and data readiness" actions={
        <>
          <span className="pill pill-green"><Icon name="shield-check" size={11} />Active Frameworks: 4</span>
          <span className="pill pill-blue"><Icon name="clock" size={11} />Next Filing Due: 47 days</span>
        </>
      } />

      <div className="card-flat p-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-semibold text-1">Filing Calendar</div>
            <div className="text-[11px] text-mute">Next 12 months of compliance deadlines</div>
          </div>
          <div className="flex items-center gap-3 text-[10.5px] text-mute">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--green-1)' }} />On track</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--warn)' }} />Due 60d</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: 'var(--danger)' }} />Overdue</span>
          </div>
        </div>
        <div className="relative">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
            {months.map((m, i) => (
              <div key={m} className="text-center text-[11px] text-mute pb-2 border-l b-border-soft" style={{ borderLeftStyle: i === 0 ? 'none' : 'solid' }}>{m}</div>
            ))}
          </div>
          <div className="h-1 rounded-full" style={{ background: 'var(--bg-3)' }} />
          <div className="relative" style={{ height: 80, marginTop: 8 }}>
            {FILING_DEADLINES.map((d, i) => {
              const left = ((d.month + 0.5) / 12) * 100;
              const top = (i % 3) * 22;
              return (
                <div key={i} className="absolute" style={{ left: left + '%', top, transform: 'translateX(-50%)' }}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="w-3 h-3 rounded-full ring-soft" style={{ background: stateColor(d.state) }} />
                    <div className="px-2 py-0.5 rounded-md text-[10.5px] whitespace-nowrap" style={{ background: 'var(--bg-1)', border: '1px solid var(--border)', color: 'var(--text-2)' }}>{d.name}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-sm font-semibold text-1 mb-2">Active Compliance Frameworks</div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {FRAMEWORKS.map(f => (
          <div key={f.id} className="card p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: f.color + '22', color: f.color }}>
                <Icon name="shield" size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold text-1 leading-snug">{f.name}</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className={'pill ' + regionPill(f.region)}>{f.region}</span>
                  <StatusPill status={f.status} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
              <div><div className="text-mute">Last filed</div><div className="text-1">{f.last}</div></div>
              <div><div className="text-mute">Next due</div><div className="text-1">{f.next}</div></div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-mute">Data completeness</span>
                <span className="text-1 font-semibold tabular-nums">{f.completeness}%</span>
              </div>
              <div className="meter"><i style={{ width: f.completeness + '%', background: f.completeness >= 70 ? 'var(--green-1)' : f.completeness >= 40 ? 'var(--warn)' : 'var(--danger)' }} /></div>
            </div>
            <button className={'btn ' + (f.status === 'Active' ? 'btn-primary' : 'btn-ghost') + ' w-full justify-center mt-3'}>
              {f.status === 'Active' ? <><Icon name="file-text" size={13} />Generate Report</> : <><Icon name="settings" size={13} />Setup Required</>}
            </button>
          </div>
        ))}
      </div>

      <div className="card-flat overflow-hidden mb-5">
        <div className="p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Data Completeness by Parameter</div>
          <div className="text-[11px] text-mute">Which frameworks require each Soilo parameter, and whether you&apos;re collecting at sufficient frequency</div>
        </div>
        <table>
          <thead>
            <tr><th>Parameter</th>{headers.map(h => <th key={h} className="text-center">{h}</th>)}</tr>
          </thead>
          <tbody>
            {PARAM_COMPLIANCE.map(row => (
              <tr key={row[0] as string}>
                <td><div className="font-semibold text-1">{row[0]}</div></td>
                {(row.slice(1) as number[]).map((v, i) => (
                  <td key={i} className="text-center">
                    {v ? <Icon name="check" size={14} className="text-green-1" /> : <Icon name="x" size={14} className="text-mute" />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card-flat p-5 mb-5" style={{ borderColor: 'color-mix(in oklab, var(--green-1) 30%, var(--border))' }}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold text-1">CSRD Pilot Tracker</div>
              <span className="pill pill-green">Report Ready</span>
            </div>
            <div className="text-[11px] text-mute">Corporate CSRD Pilot · Redacted (Pilot Client A)</div>
          </div>
          <button className="btn btn-primary"><Icon name="file-text" size={13} />Generate Pilot Report</button>
        </div>
        <div className="grid grid-cols-6 gap-4 mb-4">
          {[['Pilot start','Mar 1, 2026'],['Pilot end','May 31, 2026'],['Devices','8'],['Tests completed','247'],['Params flagged','2'],['Scale review','Jun 15, 2026']].map(([l,v]) => (
            <div key={l}>
              <div className="text-[10.5px] uppercase tracking-wider text-mute">{l}</div>
              <div className="text-[14px] font-semibold text-1 tabular-nums mt-0.5">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-[11px] text-mute w-28">Pilot progress</div>
          <div className="meter flex-1"><i style={{ width: '87%' }} /></div>
          <div className="text-[12px] font-semibold text-1 tabular-nums w-12 text-right">87%</div>
        </div>
        <div className="mt-3 text-[12px] text-3">Parameters flagged: <span className="text-1 font-semibold">Zinc deficiency</span> · <span className="text-1 font-semibold">pH trending low</span></div>
      </div>

      <div className="card-flat overflow-hidden">
        <div className="p-4 border-b b-border-soft bg-1 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-1">Audit Trail</div>
            <div className="text-[11px] text-mute">Geo-tagged, timestamped compliance actions</div>
          </div>
          <button className="btn btn-ghost"><Icon name="download" size={13} />Export CSV</button>
        </div>
        <table>
          <thead>
            <tr><th>Timestamp</th><th>Action</th><th>Field</th><th>Parameter</th><th>Value</th><th>Status</th></tr>
          </thead>
          <tbody>
            {AUDIT_TRAIL.map((a, i) => (
              <tr key={i}>
                <td className="mono text-[11.5px] text-2">{a.ts}</td>
                <td>{a.type}</td>
                <td className="mono">{a.field}</td>
                <td>{a.param}</td>
                <td className="font-semibold tabular-nums">{a.value}</td>
                <td><StatusPill status={a.status === 'Verified' ? 'Optimal' : a.status === 'Pending' ? 'Pending' : 'Attention'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Placeholder pages ─────────────────────────────────────────────────────────
function PlaceholderPage({ icon, title, subtitle, desc }: { icon: string; title: string; subtitle: string; desc: string }) {
  return (
    <div className="fade-in flex flex-col items-center justify-center" style={{ minHeight: 400 }}>
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5" style={{ background: 'var(--a1)', color: 'var(--a4)' }}>
        <Icon name={icon} size={28} />
      </div>
      <h2 className="text-[20px] font-bold text-1 mb-1">{title}</h2>
      <p className="text-[13px] text-mute mb-2">{subtitle}</p>
      <p className="text-[12px] text-3 text-center max-w-sm">{desc}</p>
    </div>
  );
}

export function FilingPage()       { return <PlaceholderPage icon="file-text"    title="Regulatory Filing"    subtitle="CSRD, ACR, Verra VCS and more"      desc="Submit and track regulatory filings across all active compliance frameworks." />; }
export function ESGPage()          { return <PlaceholderPage icon="leaf"         title="Sustainability & ESG" subtitle="ESG metrics and reporting"          desc="Monitor your ESG performance, track sustainability targets, and generate ESG reports." />; }
export function CarbonPage()       { return <PlaceholderPage icon="activity"     title="Carbon & MRV"        subtitle="Carbon sequestration and MRV"         desc="Track carbon sequestration across all enrolled fields and prepare MRV verification packages." />; }
export function VerificationPage() { return <PlaceholderPage icon="shield"       title="Verification"        subtitle="Third-party data verification"        desc="Manage third-party verification workflows and maintain audit-ready documentation." />; }
export function CopilotPage()      { return <PlaceholderPage icon="bot"          title="AI Copilot"          subtitle="Your soil intelligence assistant"     desc="Ask questions about your fields, get recommendations, and generate reports using natural language." />; }
export function AnalyticsPage()    { return <PlaceholderPage icon="bar-chart-2"  title="Analytics"           subtitle="Advanced analytics and forecasting"   desc="Deep-dive analytics, predictive models, and cross-field performance benchmarks." />; }
export function WorkflowPage()     { return <PlaceholderPage icon="check-square" title="Workflow"            subtitle="Task management and automation"       desc="Create, assign, and track field tasks. Automate workflows triggered by soil test results." />; }
