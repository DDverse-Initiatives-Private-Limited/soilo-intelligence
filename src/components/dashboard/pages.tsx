'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Icon, StatusPill, PageHeader, StatCard, HealthGauge, MiniRing } from './ui';
import { useStore, useToast, Field, Device, Report, AlertItem, Toggles } from '@/lib/store';
import {
  AddFieldModal, AddDeviceModal, FieldDetailModal, InitiateTestModal,
  ReassignModal, ConfirmModal, SetupFrameworkModal, Params16Modal,
  GenerateReportModal, Toggle,
} from './Modal';
import { WorldMap } from './WorldMap';
import { REPORT_TYPES, FRAMEWORKS, FILING_DEADLINES, PARAM_COMPLIANCE, AUDIT_TRAIL } from '@/lib/data';

// ─── Empty State ─────────────────────────────────────────────────────────────

function EmptyState({ icon, title, description, action }: {
  icon: string; title: string; description?: string; action?: { label: string; onClick: () => void };
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '56px 24px', gap: 12, textAlign: 'center',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 16,
        background: 'var(--bg-3)', border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-mute)', marginBottom: 4,
      }}>
        <Icon name={icon} size={24} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-1)' }}>{title}</div>
      {description && <div style={{ fontSize: 13, color: 'var(--text-mute)', maxWidth: 320, lineHeight: 1.6 }}>{description}</div>}
      {action && (
        <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={action.onClick}>
          <Icon name="plus" size={14} />{action.label}
        </button>
      )}
    </div>
  );
}

// ─── Overview ────────────────────────────────────────────────────────────────

export function OverviewPage() {
  const { fields, devices, reports, alerts, navigate } = useStore();
  const { showToast } = useToast();
  const [showParams16, setShowParams16] = useState(false);

  const activeAlerts = alerts.filter(a => !a.resolved);
  const onlineDevices = devices.filter(d => d.online);
  const avgHealth = fields.length
    ? Math.round(fields.reduce((s, f) => s + f.health, 0) / fields.length)
    : 0;
  const recentActivity = [...fields.slice(-3).reverse().map(f => ({
    kind: 'field', text: 'Field added', sub: `${f.city}, ${f.country} · ${f.name}`, t: 'Recently', tone: 'mute',
  })), ...devices.slice(-2).reverse().map(d => ({
    kind: 'device', text: 'Device registered', sub: `${d.sku} · ${d.id}`, t: 'Recently', tone: 'green',
  })), ...alerts.slice(-2).map(a => ({
    kind: 'alert', text: a.title, sub: `${a.field} · ${a.param}`, t: a.t, tone: 'red',
  }))].slice(0, 6);

  return (
    <div className="fade-in">
      <PageHeader title="Overview" subtitle="Real-time soil intelligence across your fleet" actions={
        <>
          <button className="btn btn-ghost" onClick={() => showToast('info', 'Export initiated', 'Your export will be ready shortly.')}>
            <Icon name="download" size={14} />Export
          </button>
          <button className="btn btn-primary" onClick={() => navigate('fields')}>
            <Icon name="plus" size={14} />New Field
          </button>
        </>
      } />

      {/* Stat cards */}
      <div className="grid grid-cols-6 gap-3 mb-5">
        <StatCard label="Active Fields"     value={fields.length || '—'}    sub={fields.length ? `${fields.length} total` : 'No fields yet'} icon="layout-grid" tone="green" />
        <StatCard label="Soil Health Index" value={avgHealth || '—'}         sub={avgHealth >= 80 ? 'Good' : avgHealth >= 65 ? 'Moderate' : fields.length ? 'Needs attention' : 'No data'} icon="leaf" tone="green" />
        <StatCard label="Devices Online"    value={onlineDevices.length || '—'} sub={devices.length ? `${onlineDevices.length}/${devices.length}` : 'No devices'} icon="wifi" tone={devices.length && onlineDevices.length < devices.length ? 'amber' : 'green'} />
        <StatCard label="Active Alerts"     value={activeAlerts.length || '—'} sub={activeAlerts.length ? `${activeAlerts.filter(a=>a.sev==='critical').length} critical` : 'No alerts'} icon="triangle-alert" tone={activeAlerts.length ? 'amber' : 'green'} />
        <StatCard label="Reports Generated" value={reports.length || '—'}   sub={reports.length ? `${reports.filter(r=>r.status==='Ready').length} ready` : 'None yet'} icon="file-text" tone="green" />
        <StatCard label="CSRD Readiness"    value={fields.length ? '—' : '—'} sub="Set up compliance" icon="shield" tone="green" />
      </div>

      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '3fr 2fr' }}>
        {/* World map */}
        <div className="card-flat p-4 flex flex-col gap-4">
          <WorldMap fields={fields} />
          <div className="flex items-center justify-between">
            <div className="text-xs text-mute">
              {fields.length === 0 ? 'Add fields with GPS coordinates to see pins' : `${fields.filter(f=>f.lat&&f.lng).length} of ${fields.length} fields with GPS`}
            </div>
            <button className="text-xs text-green-1 hover:underline" onClick={() => navigate('fields')}>View All</button>
          </div>
        </div>

        {/* Health gauge + key parameters */}
        <div className="card-flat p-5 flex flex-col">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-mute">Soil Health Index</div>
              <div className="text-sm text-1 font-semibold">Fleet average</div>
            </div>
            {fields.length > 0 && <span className="pill pill-green">{avgHealth >= 80 ? 'Good' : avgHealth >= 65 ? 'Moderate' : 'Attention'}</span>}
          </div>
          {fields.length > 0 ? (
            <>
              <HealthGauge value={avgHealth} />
              <div className="grid grid-cols-4 gap-1 text-center text-[10px] text-mute mt-1 mb-5">
                <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--green-1)' }} />Excellent 90+</div>
                <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--green-2)' }} />Good 70–89</div>
                <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--warn)' }} />Moderate 50–69</div>
                <div><span className="block w-2 h-2 rounded-full mx-auto mb-1" style={{ background: 'var(--danger)' }} />Poor &lt;50</div>
              </div>
            </>
          ) : (
            <EmptyState icon="gauge" title="No health data" description="Add fields and run tests to see your soil health index." />
          )}
          <div className="divider mb-4" />
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-1">16 Soil Parameters</div>
            <button className="text-[11px] text-green-1 hover:underline" onClick={() => setShowParams16(true)}>View All 16 Parameters</button>
          </div>
          {fields.length === 0 ? (
            <div className="text-[12px] text-mute text-center py-4">No test data yet.</div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'pH',             value: '6.4',      icon: 'flask-conical', status: 'Optimal' },
                { name: 'Organic Carbon', value: '2.4%',     icon: 'leaf',          status: 'Good'    },
                { name: 'NPK',            value: '24-18-12', icon: 'sprout',        status: 'Optimal' },
                { name: 'Moisture',       value: '28%',      icon: 'droplets',      status: 'Good'    },
              ].map(p => (
                <div key={p.name} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-1 border b-border-soft">
                  <Icon name={p.icon} size={15} className="text-green-1" />
                  <div className="text-[13px] text-1 flex-1">{p.name}</div>
                  <div className="text-[13px] font-semibold text-1 tabular-nums">{p.value}</div>
                  <StatusPill status={p.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Compliance filings */}
      <div className="card-flat p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-1">Active Filings</div>
          <button className="text-[11px] text-green-1 hover:underline" onClick={() => navigate('compliance')}>View All in Compliance tab</button>
        </div>
        {fields.length === 0 ? (
          <div className="text-[12px] text-mute py-2">Set up compliance frameworks to track filings.</div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {FRAMEWORKS.slice(0, 4).map(f => (
              <div key={f.id} className="rounded-lg p-3 bg-1 border b-border-soft flex items-center gap-3">
                <Icon name="shield" size={16} className="text-3" />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-semibold text-1">{f.name}</div>
                  <div className="text-[10.5px] text-mute">Due {f.next}</div>
                </div>
                <StatusPill status={f.status} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Carbon trend + Activity */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '13fr 7fr' }}>
        <div className="card-flat p-5">
          <div className="text-[11px] uppercase tracking-wider text-mute">Organic Carbon Improvement</div>
          <div className="text-sm font-semibold text-1 mb-3">4-season trend across active fields</div>
          {fields.length === 0 ? (
            <EmptyState icon="trending-up" title="No trend data" description="Run soil tests to start tracking organic carbon improvements." />
          ) : (
            <div style={{ height: 200 }}>
              <ResponsiveContainer>
                <AreaChart data={[{season:'S1',oc:0.9},{season:'S2',oc:1.3},{season:'S3',oc:1.8},{season:'S4',oc:avgHealth/35}]} margin={{ top: 10, right: 20, bottom: 0, left: -12 }}>
                  <defs>
                    <linearGradient id="oc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" vertical={false} />
                  <XAxis dataKey="season" tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,3]} tickFormatter={v => v+'%'} />
                  <RTooltip />
                  <Area type="monotone" dataKey="oc" stroke="var(--gold)" strokeWidth={2.5} fill="url(#oc)" dot={{ fill:'var(--gold)',r:5,strokeWidth:2,stroke:'var(--bg-2)' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card-flat p-5 flex flex-col">
          <div className="text-sm font-semibold text-1 mb-3">Recent Activity</div>
          {recentActivity.length === 0 ? (
            <EmptyState icon="clock" title="No recent activity" description="Start by adding a field and running a test." />
          ) : (
            <div className="flex flex-col">
              {recentActivity.map((a, i) => {
                const iconMap: Record<string, string> = { test: 'check-circle-2', alert: 'triangle-alert', device: 'cpu', report: 'file-text', field: 'map-pin' };
                const tone = a.tone === 'red' ? 'var(--danger)' : a.tone === 'green' ? 'var(--green-1)' : 'var(--text-mute)';
                return (
                  <div key={i} className="flex gap-3 py-2.5" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border-soft)' }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--bg-1)', color: tone, border: '1px solid var(--border)' }}>
                      <Icon name={iconMap[a.kind] || 'activity'} size={13} />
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
          )}
        </div>
      </div>

      <Params16Modal open={showParams16} onClose={() => setShowParams16(false)} />
    </div>
  );
}

// ─── Fields ──────────────────────────────────────────────────────────────────

const PARAMETERS_DETAIL = [
  { name: 'pH',             value: '6.4', unit: '',    status: 'Optimal', optimal: '6.2–7.0' },
  { name: 'Organic Carbon', value: '2.4', unit: '%',   status: 'Good',    optimal: '2.0–5.0%' },
  { name: 'Nitrogen',       value: '0.24',unit: '%',   status: 'Optimal', optimal: '0.15–0.30%' },
  { name: 'Phosphorus',     value: '38',  unit: 'ppm', status: 'High',    optimal: '15–50 ppm' },
  { name: 'Potassium',      value: '210', unit: 'ppm', status: 'Optimal', optimal: '150–250 ppm' },
  { name: 'Moisture',       value: '28',  unit: '%',   status: 'Optimal', optimal: '20–35%' },
  { name: 'Temperature',    value: '18',  unit: '°C',  status: 'Good',    optimal: '10–25°C' },
  { name: 'Zinc',           value: '0.8', unit: 'ppm', status: 'Low',     optimal: '1.0–3.0 ppm' },
];

export function FieldsPage() {
  const { fields, removeField, navigate } = useStore();
  const { showToast } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState<Field | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showTest, setShowTest] = useState<Field | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Field | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All Status');
  const [filterCrop, setFilterCrop] = useState('All Crops');

  const crops = [...new Set(fields.map(f => f.crop))];
  const filtered = fields.filter(f => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.name.toLowerCase().includes(q) || f.city.toLowerCase().includes(q) || f.country.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'All Status' || f.status === filterStatus;
    const matchCrop = filterCrop === 'All Crops' || f.crop === filterCrop;
    return matchSearch && matchStatus && matchCrop;
  });

  const healthColor = (h: number) => h >= 80 ? 'pill-green' : h >= 65 ? 'pill-amber' : 'pill-red';
  const statusColor = (s: string) => ({ Active: 'pill-green', Moderate: 'pill-amber', Attention: 'pill-red' }[s] || 'pill-green');

  return (
    <div className="fade-in">
      <PageHeader title="Fields Management" subtitle={fields.length ? `${fields.length} field${fields.length !== 1 ? 's' : ''} registered` : 'No fields yet'} actions={
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}><Icon name="plus" size={14} />Add New Field</button>
      } />

      {fields.length === 0 ? (
        <div className="card-flat">
          <EmptyState icon="map-pin" title="No fields added yet"
            description="Add your first field to start soil testing and tracking health metrics."
            action={{ label: 'Add Your First Field', onClick: () => setShowAdd(true) }} />
        </div>
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
          <div className="card-flat overflow-hidden">
            <div className="flex items-center gap-2 p-3 border-b b-border-soft bg-1">
              <select className="input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                <option>All Status</option>
                <option>Active</option><option>Moderate</option><option>Attention</option>
              </select>
              <select className="input" value={filterCrop} onChange={e => setFilterCrop(e.target.value)}>
                <option>All Crops</option>
                {crops.map(c => <option key={c}>{c}</option>)}
              </select>
              <div className="flex-1" />
              <div className="relative">
                <Icon name="search" size={14} className="text-mute absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input className="input pl-8" placeholder="Search field name…" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-mute text-sm">No fields match your search.</div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ minWidth: 720 }}>
                  <thead>
                    <tr><th>Field</th><th>Location</th><th>Acres</th><th>Crop</th><th>Last Tested</th><th>Health</th><th>Status</th><th></th></tr>
                  </thead>
                  <tbody>
                    {filtered.map(f => (
                      <tr key={f.id} onClick={() => { setSelected(f); }}
                          style={selected?.id === f.id ? { background: 'color-mix(in oklab, var(--green-1) 8%, transparent)' } : {}}>
                        <td><div className="font-semibold text-1">{f.name}</div><div className="text-[11px] text-mute">{f.id}</div></td>
                        <td className="text-2">{f.city}, {f.country}</td>
                        <td className="tabular-nums">{f.acreage || '—'}</td>
                        <td>{f.crop}</td>
                        <td className="text-mute">{f.tested}</td>
                        <td><span className={'pill ' + healthColor(f.health)}>{f.health}</span></td>
                        <td><span className={'pill ' + statusColor(f.status)}>{f.status}</span></td>
                        <td>
                          <div className="flex gap-1 text-mute" onClick={e => e.stopPropagation()}>
                            <button className="p-1.5 rounded hover:bg-3 hover:text-1" title="View" onClick={() => { setSelected(f); setShowDetail(true); }}><Icon name="eye" size={14} /></button>
                            <button className="p-1.5 rounded hover:bg-3 hover:text-1" title="Test" onClick={() => setShowTest(f)}><Icon name="flask-conical" size={14} /></button>
                            <button className="p-1.5 rounded hover:bg-3 hover:text-1" title="Report" onClick={() => navigate('reports')}><Icon name="file-text" size={14} /></button>
                            <button className="p-1.5 rounded hover:text-danger text-mute" title="Delete" onClick={() => setConfirmDelete(f)}><Icon name="trash-2" size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Side panel */}
          <div className="card-flat p-5">
            {selected ? (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-1">{selected.name}</h3>
                      <StatusPill status={selected.status} />
                    </div>
                    <div className="text-[12px] text-mute mt-0.5">{selected.city}, {selected.country} · {selected.acreage} acres · {selected.crop}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider text-mute">Health</div>
                    <div className="text-2xl font-bold text-green-1 tabular-nums">{selected.health}</div>
                  </div>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-mute mt-5 mb-2">Parameters</div>
                <div className="scroll-y" style={{ maxHeight: 300 }}>
                  {PARAMETERS_DETAIL.map(p => (
                    <div key={p.name} className="flex items-center gap-3 py-2 border-b b-border-soft">
                      <div className="flex-1">
                        <div className="text-[13px] text-1">{p.name}</div>
                        <div className="text-[10.5px] text-mute">Optimal {p.optimal}</div>
                      </div>
                      <div className="w-20 meter"><i style={{ width: (p.status === 'Low' ? 35 : 78)+'%', background: p.status === 'Low' ? 'var(--warn)' : 'var(--green-1)' }} /></div>
                      <div className="w-16 text-right text-[12.5px] font-semibold text-1 tabular-nums">{p.value}<span className="text-mute font-normal text-[10px] ml-0.5">{p.unit}</span></div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="btn btn-ghost flex-1" onClick={() => showToast('info', 'History', 'Coming soon.')}><Icon name="history" size={13} />History</button>
                  <button className="btn btn-ghost flex-1" onClick={() => showToast('info', 'Export', 'Downloading field data…')}><Icon name="download" size={13} />Export</button>
                </div>
              </>
            ) : (
              <EmptyState icon="map-pin" title="Select a field" description="Click a row to view field details and parameters." />
            )}
          </div>
        </div>
      )}

      <AddFieldModal open={showAdd} onClose={() => setShowAdd(false)} />
      <FieldDetailModal open={showDetail} onClose={() => setShowDetail(false)} field={selected} />
      <InitiateTestModal open={!!showTest} onClose={() => setShowTest(null)} field={showTest} />
      <ConfirmModal open={!!confirmDelete} onClose={() => setConfirmDelete(null)}
        title="Delete Field" message={`Remove "${confirmDelete?.name}" from your fields? This cannot be undone.`}
        danger onConfirm={() => { removeField(confirmDelete!.id); setSelected(null); showToast('success', 'Field deleted'); }} />
    </div>
  );
}

// ─── Insights ────────────────────────────────────────────────────────────────

export function InsightsPage() {
  const { fields } = useStore();
  const [trendsOn, setTrendsOn] = useState({ pH: true, oc: true, npk: true });
  const [range, setRange] = useState('1Y');
  const hasData = fields.length > 0;
  const csrdR = hasData ? 12 : 0;
  const csrdC = Math.PI * 2 * 32;

  return (
    <div className="fade-in">
      <PageHeader title="Soil Intelligence Insights" subtitle="Patterns and outliers across your fleet" />

      {!hasData ? (
        <div className="card-flat">
          <EmptyState icon="bar-chart-3" title="No insights yet"
            description="Recommendations and insights are generated after your first soil test. Add fields and run tests to see analytics here." />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Most Deficient Parameter</div>
              <div className="text-mute text-sm">Run tests to identify deficiencies.</div>
            </div>
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Best Performing Region</div>
              <div className="text-mute text-sm">No regional data yet.</div>
            </div>
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider text-mute mb-2">Carbon Sequestration</div>
              <div className="text-mute text-sm">No season data yet.</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="card-flat p-5">
              <div className="text-sm font-semibold text-1 mb-1">Parameter Status Across All Fields</div>
              <div className="text-[11px] text-mute mb-4">Optimal · Moderate · Deficient distribution</div>
              <EmptyState icon="bar-chart-horizontal" title="No data yet" description="Run tests to see parameter distribution." />
            </div>
            <div className="card-flat p-5">
              <div className="text-sm font-semibold text-1 mb-1">Regional Performance</div>
              <div className="text-[11px] text-mute mb-4">Current vs previous season</div>
              <EmptyState icon="map" title="No regional data" description="Add fields across multiple regions to compare performance." />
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
                  <button key={r} onClick={() => setRange(r)} className="btn btn-ghost px-2.5 py-1 text-[11px]"
                          style={range === r ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}}>{r}</button>
                ))}
              </div>
            </div>
            <EmptyState icon="trending-up" title="No trend data yet" description="Trend data appears after multiple tests across time." />
          </div>

          <div className="card-flat p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-sm font-semibold text-1">SoiloRx Intelligence</div>
              <span className="pill" style={{ background: 'color-mix(in oklab, var(--green-1) 18%, transparent)', color: 'var(--green-1)', border: '1px solid color-mix(in oklab, var(--green-1) 30%, transparent)' }}>
                <Icon name="sparkles" size={10} /> AI
              </span>
            </div>
            <EmptyState icon="sparkles" title="No recommendations yet"
              description="SoiloRx AI generates insights after analyzing your soil test results." />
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
                  <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="32" stroke="var(--bg-3)" strokeWidth="6" fill="none" />
                    <circle cx="40" cy="40" r="32" stroke="var(--green-1)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={csrdC} strokeDashoffset={csrdC - (csrdR / 100) * csrdC} transform="rotate(-90 40 40)" />
                    <text x="40" y="40" dominantBaseline="central" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--text-1)">{csrdR}</text>
                    <text x="40" y="54" dominantBaseline="central" textAnchor="middle" fontSize="8" fill="var(--text-mute)">/ 100</text>
                  </svg>
                  <div className="flex-1">
                    <div className="text-[12px] text-2 leading-snug">Set up compliance frameworks to track CSRD readiness.</div>
                  </div>
                </div>
              </div>
              <div className="card p-5">
                <div className="text-[11px] uppercase tracking-wider text-mute mb-3">Carbon Credit Potential</div>
                <EmptyState icon="leaf" title="No data" description="Enroll fields to calculate carbon potential." />
              </div>
              <div className="card p-5">
                <div className="text-[11px] uppercase tracking-wider text-mute mb-3">MRV Data Quality Index</div>
                <EmptyState icon="shield-check" title="No MRV data" description="Start testing to build your MRV quality index." />
              </div>
            </div>
          </div>
        </>
      )}
      {/* suppress unused warnings */}
      {false && <>{trendsOn.pH}{range}</>}
    </div>
  );
}

// ─── Recommendations ─────────────────────────────────────────────────────────

export function RecommendationsPage() {
  const { recommendations, setRecommendation, fields } = useStore();
  const { showToast } = useToast();
  const [mode, setMode] = useState<'Agronomic' | 'Compliance-Driven'>('Agronomic');
  const urgencyPill = (u: string) => u === 'High' ? 'pill-red' : u === 'Medium' ? 'pill-amber' : 'pill-green';

  if (fields.length === 0) {
    return (
      <div className="fade-in">
        <PageHeader title="SoiloRx AI Recommendations" subtitle="Auto-generated, field-specific actions" />
        <div className="card-flat">
          <EmptyState icon="lightbulb" title="No recommendations yet"
            description="Recommendations are generated after your first soil test. Add fields and run tests to get started." />
        </div>
      </div>
    );
  }

  const summary = [
    { name: 'Applied',   value: Object.values(recommendations).filter(v=>v==='applied').length,   color: 'var(--green-1)' },
    { name: 'Pending',   value: Object.values(recommendations).filter(v=>v==='pending').length + Math.max(0, 3 - Object.keys(recommendations).length), color: 'var(--warn)' },
    { name: 'Dismissed', value: Object.values(recommendations).filter(v=>v==='dismissed').length, color: 'var(--text-mute)' },
  ];
  const total = summary.reduce((s, x) => s + x.value, 0) || 1;
  const summaryPct = summary.map(s => ({ ...s, value: Math.round((s.value / total) * 100) }));

  const SAMPLE_RECS = [
    { id: 'R-S1', field: fields[0]?.name || 'Field', loc: `${fields[0]?.city || '—'}, ${fields[0]?.country || '—'}`, urgency: 'High', param: 'pH', framework: '', action: 'Apply agricultural lime to bring pH to optimal range for your crop.', yield: '+15%', cost: '$480', ts: 'Now', status: 'Pending' },
    { id: 'R-S2', field: fields[0]?.name || 'Field', loc: `${fields[0]?.city || '—'}, ${fields[0]?.country || '—'}`, urgency: 'Medium', param: 'Organic Carbon', framework: '', action: 'Cover crop rotation recommended to build soil organic carbon.', yield: '+7%', cost: '$320', ts: '1d ago', status: 'Pending' },
  ];
  const CSRD_RECS = [
    { id: 'CR-S1', field: fields[0]?.name || 'Field', loc: `${fields[0]?.city || '—'}, ${fields[0]?.country || '—'}`, urgency: 'High', param: 'Organic Carbon', framework: 'ESRS E4', action: 'Increase testing frequency to quarterly for CSRD disclosure requirements.', yield: 'n/a', cost: '$80', ts: '3h ago', status: 'Pending' },
  ];
  const list = mode === 'Agronomic' ? SAMPLE_RECS : CSRD_RECS;

  return (
    <div className="fade-in">
      <PageHeader title="SoiloRx AI Recommendations" subtitle="Auto-generated, field-specific actions" actions={
        <button className="btn btn-ghost"><Icon name="filter" size={14} />Customize</button>
      } />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1 p-1 bg-1 rounded-lg border b-border">
          {(['Agronomic', 'Compliance-Driven'] as const).map(m => (
            <button key={m} onClick={() => setMode(m)} className="px-3 py-1.5 rounded-md text-[12.5px]"
                    style={mode === m ? { background: 'var(--bg-3)', color: 'var(--text-1)' } : { color: 'var(--text-3)' }}>
              <span className="inline-flex items-center gap-1.5">
                <Icon name={m === 'Agronomic' ? 'sprout' : 'shield'} size={12} />{m}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="flex flex-col gap-3">
          {list.map(r => {
            const rStatus = recommendations[r.id] || 'pending';
            return (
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
                      <div className="ml-auto"><StatusPill status={rStatus === 'applied' ? 'Applied' : rStatus === 'dismissed' ? 'Dismissed' : 'Pending'} /></div>
                    </div>
                    {rStatus === 'pending' && (
                      <div className="flex gap-2">
                        <button className="btn btn-primary" onClick={() => { setRecommendation(r.id, 'applied'); showToast('success', 'Applied', 'Recommendation marked as applied.'); }}>
                          <Icon name="check" size={13} />Mark as Applied
                        </button>
                        <button className="btn btn-ghost" onClick={() => { setRecommendation(r.id, 'dismissed'); showToast('info', 'Dismissed'); }}>
                          <Icon name="x" size={13} />Dismiss
                        </button>
                      </div>
                    )}
                    {rStatus !== 'pending' && <div className="text-[12px] text-mute italic">{rStatus === 'applied' ? 'Marked as applied.' : 'Dismissed.'}</div>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-4">
          <div className="card-flat p-5">
            <div className="text-sm font-semibold text-1 mb-1">This Season Summary</div>
            <div className="text-[11px] text-mute mb-4">{list.length} recommendations</div>
            <div style={{ height: 160 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={summaryPct} dataKey="value" innerRadius={40} outerRadius={64} paddingAngle={2}>
                    {summaryPct.map((s, i) => <Cell key={i} fill={s.color} stroke="var(--bg-2)" strokeWidth={2} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              {summaryPct.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-[12px]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-2 flex-1">{s.name}</span>
                  <span className="font-semibold text-1 tabular-nums">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Fleet ────────────────────────────────────────────────────────────────────

export function FleetPage() {
  const { devices, removeDevice, fields } = useStore();
  const { showToast } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [reassignDev, setReassignDev] = useState<Device | null>(null);
  const [confirmDel, setConfirmDel] = useState<Device | null>(null);
  const [showDetailDev, setShowDetailDev] = useState<Device | null>(null);

  const online = devices.filter(d => d.online);

  return (
    <div className="fade-in">
      <PageHeader title="Device Fleet Management"
        subtitle={devices.length ? `${devices.length} device${devices.length !== 1 ? 's' : ''} registered` : 'No devices registered'}
        actions={<button className="btn btn-primary" onClick={() => setShowAdd(true)}><Icon name="plus" size={14} />Add New Device</button>} />

      {devices.length > 0 && (
        <div className="grid grid-cols-5 gap-3 mb-5">
          <StatCard label="Total Devices"  value={devices.length}  sub="Provisioned"       tone="green" icon="cpu"           />
          <StatCard label="Online"          value={online.length}   sub="Healthy"           tone="green" icon="wifi"          />
          <StatCard label="Offline"         value={devices.length - online.length} sub={devices.length - online.length ? 'Investigate' : 'All good'} tone={devices.length - online.length ? 'red' : 'green'} icon="wifi-off" />
          <StatCard label="Tests Today"     value="—"               sub="No data"           tone="green" icon="flask-conical" />
          <StatCard label="This Month"      value="—"               sub="No data"           tone="green" icon="calendar"      />
        </div>
      )}

      {devices.length === 0 ? (
        <div className="card-flat">
          <EmptyState icon="cpu" title="No devices registered"
            description="Add your first Soilo device to start collecting soil data from the field."
            action={{ label: 'Add New Device', onClick: () => setShowAdd(true) }} />
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          {devices.map(d => {
            const off = !d.online;
            return (
              <div key={d.id} className="card p-3" style={off ? { borderColor: 'color-mix(in oklab, var(--danger) 45%, transparent)', opacity: 0.8 } : {}}>
                <div className="rounded-lg flex items-center justify-center mb-3" style={{ height: 72, background: 'var(--bg-1)', border: '1px dashed var(--border)' }}>
                  <Icon name={d.sku === 'Soilo Essence' ? 'cylinder' : 'cpu'} size={26} className="text-3" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-1 text-[13px] mono">{d.id}</div>
                  <span className="flex items-center gap-1 text-[10.5px]" style={{ color: off ? 'var(--danger)' : 'var(--green-1)' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} />{off ? 'Offline' : 'Online'}
                  </span>
                </div>
                <div className="text-[11px] text-mute">{d.sku}</div>
                <div className="text-[11.5px] text-2 mt-1 truncate">{fields.find(f=>f.id===d.assignedField)?.name || d.assignedField || 'Unassigned'}</div>
                <div className="divider my-2" />
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1 text-3"><Icon name="battery" size={12} />{d.battery}%</span>
                  <span className="flex items-center gap-1 text-3"><Icon name="signal" size={12} />{d.signal || '—'}</span>
                  <span className="text-mute">{d.tests} tests</span>
                </div>
                <div className="text-[10.5px] text-mute mt-1">Last sync · {d.sync}</div>
                <div className="flex gap-1 mt-2">
                  <button className="btn btn-ghost flex-1 text-[11px] justify-center py-1" onClick={() => setShowDetailDev(d)}>View</button>
                  <button className="btn btn-ghost flex-1 text-[11px] justify-center py-1" onClick={() => setReassignDev(d)}>Assign</button>
                  <button className="btn btn-ghost px-2 py-1 text-[11px]" onClick={() => showToast('info', 'Device settings', 'Coming soon.')}><Icon name="settings" size={13} /></button>
                  <button className="btn btn-ghost px-2 py-1 text-[11px]" onClick={() => setConfirmDel(d)} style={{ color: 'var(--danger)' }}><Icon name="trash-2" size={13} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AddDeviceModal open={showAdd} onClose={() => setShowAdd(false)} />
      <ReassignModal open={!!reassignDev} onClose={() => setReassignDev(null)} device={reassignDev} />
      <ConfirmModal open={!!confirmDel} onClose={() => setConfirmDel(null)}
        title="Remove Device" message={`Remove ${confirmDel?.id} from fleet?`} danger
        onConfirm={() => { removeDevice(confirmDel!.id); showToast('success', 'Device removed'); }} />
      {/* Device Detail */}
      {showDetailDev && (
        <div className="modal-overlay" onClick={() => setShowDetailDev(null)}>
          <div className="modal-card" style={{ width: 420 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-1)' }}>{showDetailDev.id}</div>
              <button className="modal-close" onClick={() => setShowDetailDev(null)}><Icon name="x" size={16} /></button>
            </div>
            <div className="modal-body">
              {[['SKU', showDetailDev.sku], ['Serial', showDetailDev.serialNumber], ['Purchase Date', showDetailDev.purchaseDate || '—'],
                ['Status', showDetailDev.online ? 'Online' : 'Offline'], ['Battery', showDetailDev.battery + '%'],
                ['Signal', showDetailDev.signal + '/3'], ['Tests', String(showDetailDev.tests)], ['Last sync', showDetailDev.sync]
              ].map(([l, v]) => (
                <div key={l} className="flex items-center justify-between py-2 border-b b-border-soft text-sm">
                  <span className="text-mute">{l}</span><span className="text-1 font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Reports ─────────────────────────────────────────────────────────────────

export function ReportsPage({ preselectedType }: { preselectedType?: string }) {
  const { reports, removeReport, toggles, setToggle } = useStore();
  const { showToast } = useToast();
  const [showGenerate, setShowGenerate] = useState(!!preselectedType);
  const [confirmDel, setConfirmDel] = useState<Report | null>(null);
  const [filter, setFilter] = useState('All');

  const filteredReports = filter === 'All' ? reports : reports.filter(r => r.type.includes(filter));

  const SCHEDULED = [
    { key: 'weeklySoilSummary'   as keyof Toggles, name: 'Weekly Soil Summary',   when: 'Every Monday 8:00am'   },
    { key: 'monthlyCarbonReport' as keyof Toggles, name: 'Monthly Carbon Report', when: '1st of each month'     },
    { key: 'quarterlyFleetReport'as keyof Toggles, name: 'Quarterly Fleet Report', when: 'First Tue of quarter'  },
  ];

  return (
    <div className="fade-in">
      <PageHeader title="Reports & Exports" subtitle="Generate, download, and schedule reports" actions={
        <>
          <button className="btn btn-ghost" onClick={() => showToast('info', 'Export All initiated', 'Your reports will be ready shortly.')}>
            <Icon name="download" size={14} />Export All
          </button>
          <button className="btn btn-primary" onClick={() => setShowGenerate(true)}>
            <Icon name="sparkles" size={14} />Generate Report
          </button>
        </>
      } />

      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Generate form */}
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Report Configuration</div>
          <button className="btn btn-primary" onClick={() => setShowGenerate(true)}>
            <Icon name="sparkles" size={14} />Open Report Builder
          </button>
        </div>

        {/* Scheduled */}
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-3">Scheduled Reports</div>
          {SCHEDULED.map(s => (
            <div key={s.key} className="flex items-center gap-3 p-3 rounded-lg bg-1 border b-border-soft mb-2">
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-1">{s.name}</div>
                <div className="text-[11px] text-mute">{s.when}</div>
              </div>
              <Toggle checked={toggles[s.key]} onChange={v => setToggle(s.key, v)} />
            </div>
          ))}
        </div>
      </div>

      {/* Reports table */}
      <div className="card-flat overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Recent Reports</div>
          <select className="input text-[12px]" value={filter} onChange={e => setFilter(e.target.value)} style={{ padding: '6px 10px' }}>
            <option value="All">All Reports</option>
            {REPORT_TYPES.slice(0, 6).map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        {filteredReports.length === 0 ? (
          <EmptyState icon="file-text" title="No reports generated yet"
            description="Configure your fields and run your first test, then generate a report."
            action={{ label: 'Generate Report', onClick: () => setShowGenerate(true) }} />
        ) : (
          <table>
            <thead><tr><th>Report</th><th>Type</th><th>Generated</th><th>Fields</th><th>Format</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {filteredReports.map(r => (
                <tr key={r.id}>
                  <td><div className="font-semibold text-1">{r.name}</div></td>
                  <td><span className="pill pill-blue">{r.type}</span></td>
                  <td className="text-mute">{r.date}</td>
                  <td className="tabular-nums">{r.fields}</td>
                  <td>{r.format}</td>
                  <td><StatusPill status={r.status === 'Ready' ? 'Active' : 'Pending'} /></td>
                  <td>
                    <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                      <button className="btn btn-ghost px-2 py-1 text-[11px]" onClick={() => showToast('info', 'Downloading report…')}>
                        <Icon name="download" size={12} />
                      </button>
                      <button className="btn btn-ghost px-2 py-1 text-[11px]" style={{ color: 'var(--danger)' }}
                              onClick={() => setConfirmDel(r)}>
                        <Icon name="trash-2" size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <GenerateReportModal open={showGenerate} onClose={() => setShowGenerate(false)} preselectedType={preselectedType} />
      <ConfirmModal open={!!confirmDel} onClose={() => setConfirmDel(null)}
        title="Delete Report" message={`Delete "${confirmDel?.name}"? This cannot be undone.`} danger
        onConfirm={() => { removeReport(confirmDel!.id); showToast('success', 'Report deleted'); }} />
    </div>
  );
}

// ─── Alerts ──────────────────────────────────────────────────────────────────

export function AlertsPage() {
  const { alerts, resolveAlert, navigate } = useStore();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<'All' | 'critical' | 'warning' | 'info' | 'resolved'>('All');

  const sevColor = (s: string) => s === 'critical' ? 'var(--danger)' : s === 'warning' ? 'var(--warn)' : '#60A5FA';
  const sevBg = (s: string) => s === 'critical' ? 'color-mix(in oklab, var(--danger) 14%, transparent)' : s === 'warning' ? 'color-mix(in oklab, var(--warn) 14%, transparent)' : 'color-mix(in oklab, #60A5FA 12%, transparent)';

  const displayed = alerts.filter(a => {
    if (filter === 'All') return !a.resolved;
    if (filter === 'resolved') return a.resolved;
    return !a.resolved && a.sev === filter;
  });

  const counts = {
    critical: alerts.filter(a => !a.resolved && a.sev === 'critical').length,
    warning:  alerts.filter(a => !a.resolved && a.sev === 'warning').length,
    info:     alerts.filter(a => !a.resolved && a.sev === 'info').length,
    resolved: alerts.filter(a => a.resolved).length,
  };

  return (
    <div className="fade-in">
      <PageHeader title="Alerts" subtitle={alerts.length ? `${alerts.filter(a=>!a.resolved).length} active alerts` : 'No alerts configured'} actions={
        <button className="btn btn-ghost" onClick={() => showToast('info', 'All alerts muted')}><Icon name="bell-off" size={14} />Mute All</button>
      } />

      {alerts.length === 0 ? (
        <div className="card-flat">
          <EmptyState icon="bell" title="No alerts configured"
            description="Set up alert thresholds in Settings to get notified when soil parameters go out of range." />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 mb-5">
            <StatCard label="Critical" value={counts.critical} sub="Requires immediate action" tone="red"   icon="alert-circle"  />
            <StatCard label="Warnings" value={counts.warning}  sub="Monitor closely"           tone="amber" icon="triangle-alert" />
            <StatCard label="Info"     value={counts.info}     sub="For your awareness"        tone="green" icon="info"           />
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 mb-4 p-1 bg-1 rounded-xl border b-border w-fit">
            {([['All', 'All'], ['critical', 'Critical'], ['warning', 'Warning'], ['info', 'Info'], ['resolved', 'Resolved']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                      className="px-3 py-1.5 rounded-lg text-[12px]"
                      style={filter === k ? { background: 'var(--bg-3)', color: 'var(--text-1)', fontWeight: 600 } : { color: 'var(--text-3)' }}>
                {l}{k !== 'All' ? ` (${counts[k as keyof typeof counts]})` : ''}
              </button>
            ))}
          </div>

          {displayed.length === 0 ? (
            <div className="card-flat p-8 text-center text-mute text-sm">No {filter === 'All' ? 'active' : filter} alerts.</div>
          ) : (
            <div className="flex flex-col gap-3">
              {displayed.map((a) => (
                <div key={a.id} className="card p-4" style={{ borderColor: `color-mix(in oklab, ${a.resolved ? 'var(--border)' : sevColor(a.sev)} 40%, var(--border))` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: a.resolved ? 'var(--bg-3)' : sevBg(a.sev), color: a.resolved ? 'var(--text-mute)' : sevColor(a.sev) }}>
                      <Icon name={a.resolved ? 'check-circle-2' : a.sev === 'critical' ? 'alert-circle' : a.sev === 'warning' ? 'triangle-alert' : 'info'} size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[13px] font-semibold text-1">{a.title}</span>
                        {!a.resolved && <span className="pill text-[10px]" style={{ background: sevBg(a.sev), color: sevColor(a.sev), border: `1px solid color-mix(in oklab, ${sevColor(a.sev)} 30%, transparent)` }}>{a.sev}</span>}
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
                      {!a.resolved && (
                        <button className="btn btn-primary" onClick={() => { resolveAlert(a.id); showToast('success', 'Alert resolved'); }}>
                          <Icon name="check" size={13} />Resolve
                        </button>
                      )}
                      <button className="btn btn-ghost" onClick={() => navigate('fields')}>
                        <Icon name="external-link" size={13} />View Field
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── Compliance ───────────────────────────────────────────────────────────────

export function CompliancePage() {
  const { navigate } = useStore();
  const { showToast } = useToast();
  const [setupFw, setSetupFw] = useState('');

  return (
    <div className="fade-in">
      <PageHeader title="Compliance & Regulatory" subtitle="Framework coverage and filing status" actions={
        <button className="btn btn-primary" onClick={() => navigate('reports')}><Icon name="file-text" size={14} />Generate Report</button>
      } />

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard label="Active Frameworks" value={5}    sub="Enrolled"              tone="green" icon="shield"      />
        <StatCard label="CSRD Readiness"    value="78%"  sub="ESRS E4 data coverage" tone="green" icon="check-circle"/>
        <StatCard label="Upcoming Deadline" value="49d"  sub="ACR Annual Monitoring" tone="amber" icon="calendar"   />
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
                  <div className="meter"><i style={{ width: f.completeness+'%', background: f.color }} /></div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10.5px] text-mute">{f.region} · Next: {f.next}</span>
                    <div className="flex items-center gap-2">
                      <StatusPill status={f.status} />
                      {f.status !== 'Active' && (
                        <button className="text-[10px] text-green-1 hover:underline" onClick={() => setSetupFw(f.name)}>Setup Required</button>
                      )}
                      <button className="text-[10px] text-mute hover:text-1" onClick={() => navigate('reports')}>Generate Report</button>
                    </div>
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

      {/* CSRD Readiness card */}
      <div className="card-flat p-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-1">CSRD Insights</div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="card p-4">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-2">View Data Gaps</div>
            <button className="btn btn-ghost text-[12px]" onClick={() => showToast('info', 'Data Gaps', 'pH, Organic Carbon, and Boron need more frequent testing for 95% CSRD readiness.')}>
              <Icon name="search" size={13} />View Gaps
            </button>
          </div>
          <div className="card p-4">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-2">MRV Report</div>
            <button className="btn btn-primary text-[12px]" onClick={() => navigate('reports')}>
              <Icon name="file-text" size={13} />Generate MRV Report
            </button>
          </div>
          <div className="card p-4">
            <div className="text-[11px] uppercase tracking-wider text-mute mb-2">CSRD Pilot</div>
            <button className="btn btn-ghost text-[12px]" onClick={() => navigate('reports')}>
              <Icon name="file-text" size={13} />Generate Pilot Report
            </button>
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
        <div className="flex items-center justify-between p-4 border-b b-border-soft bg-1">
          <div className="text-sm font-semibold text-1">Audit Trail</div>
          <button className="btn btn-ghost text-[12px]" onClick={() => showToast('info', 'Audit Trail exported to CSV')}>
            <Icon name="download" size={13} />Export CSV
          </button>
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

      <SetupFrameworkModal open={!!setupFw} onClose={() => setSetupFw('')} framework={setupFw} />
    </div>
  );
}

// ─── Settings ────────────────────────────────────────────────────────────────

export function SettingsPage() {
  const { toggles, setToggle, integrations, setIntegration } = useStore();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'org' | 'notifications' | 'integrations'>('org');
  const [orgName, setOrgName] = useState('DDverse Initiatives');
  const [timezone, setTimezone] = useState('UTC+5:30 (IST)');
  const [confirmDisconnect, setConfirmDisconnect] = useState('');

  const ALERT_TOGGLES: Array<[keyof Toggles, string]> = [
    ['phThreshold',       'pH threshold alerts'],
    ['organicCarbon',     'Organic Carbon alerts'],
    ['npk',               'NPK composite alerts'],
    ['ec',                'EC (Electrical Conductivity) alerts'],
    ['deviceOffline',     'Device offline alerts'],
    ['weatherRisk',       'Weather risk alerts'],
    ['csrdDataGap',       'CSRD data gap alerts'],
    ['mrvFrequency',      'MRV frequency alerts'],
    ['pilotReportReady',  'Pilot report ready alerts'],
    ['complianceDeadline','Compliance deadline approaching'],
  ];

  const INTEGRATIONS = [
    { key: 'farmos', name: 'FarmOS', desc: 'Sync field data with FarmOS' },
    { key: 'climate', name: 'Climate FieldView', desc: 'Import field boundaries' },
    { key: 'johndeere', name: 'John Deere Operations', desc: 'Equipment telemetry' },
  ];

  return (
    <div className="fade-in">
      <PageHeader title="Settings" subtitle="Account and organization configuration" />

      <div className="flex items-center gap-1 mb-5 p-1 bg-1 rounded-xl border b-border w-fit">
        {([['org','Organization'],['notifications','Notifications'],['integrations','Integrations']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)}
                  className="px-4 py-2 rounded-lg text-[12.5px]"
                  style={tab === k ? { background: 'var(--bg-3)', color: 'var(--text-1)', fontWeight: 600 } : { color: 'var(--text-3)' }}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'org' && (
        <div className="grid grid-cols-2 gap-4">
          <div className="card-flat p-5">
            <div className="text-sm font-semibold text-1 mb-4">Organization</div>
            <div className="flex flex-col gap-3">
              {([['Organization Name', orgName, setOrgName], ['Plan', 'Pro', null], ['API Key', 'sk-live-••••••••', null], ['Time Zone', timezone, setTimezone]] as const).map(([l, v, setter]) => (
                <div key={l} className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-mute uppercase tracking-wider">{l}</label>
                  <input className="input" value={v} readOnly={!setter} onChange={setter ? (e => setter(e.target.value)) : undefined} />
                </div>
              ))}
              <button className="btn btn-primary mt-2" onClick={() => showToast('success', 'Profile updated successfully')}>Save Changes</button>
            </div>
          </div>
          <div className="card-flat p-5">
            <div className="text-sm font-semibold text-1 mb-4">Channel Preferences</div>
            {([['emailNotif','Email notifications'],['smsNotif','SMS notifications'],['whatsappNotif','WhatsApp notifications']] as const).map(([k,l]) => (
              <div key={k} className="flex items-center justify-between p-3 rounded-lg bg-1 border b-border-soft mb-2">
                <span className="text-[13px] text-1">{l}</span>
                <Toggle checked={toggles[k]} onChange={v => { setToggle(k, v); showToast('success', `${l} ${v ? 'enabled' : 'disabled'}`); }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Alert Thresholds</div>
          <div className="flex flex-col gap-2">
            {ALERT_TOGGLES.map(([k, l]) => (
              <div key={k} className="flex items-center justify-between p-3 rounded-lg bg-1 border b-border-soft">
                <span className="text-[13px] text-1">{l}</span>
                <Toggle checked={toggles[k]} onChange={v => { setToggle(k, v); showToast('success', `${l} ${v ? 'enabled' : 'disabled'}`); }} />
              </div>
            ))}
          </div>
          <button className="btn btn-primary mt-4" onClick={() => showToast('success', 'Notification settings saved')}>Save Changes</button>
        </div>
      )}

      {tab === 'integrations' && (
        <div className="card-flat p-5">
          <div className="text-sm font-semibold text-1 mb-4">Third-Party Integrations</div>
          <div className="flex flex-col gap-3">
            {INTEGRATIONS.map(int => {
              const connected = integrations[int.key];
              return (
                <div key={int.key} className="flex items-center gap-4 p-4 rounded-xl bg-1 border b-border">
                  <div className="w-10 h-10 rounded-xl bg-3 border b-border flex items-center justify-center">
                    <Icon name="plug" size={18} className="text-3" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-1">{int.name}</div>
                    <div className="text-[11px] text-mute">{int.desc}</div>
                  </div>
                  {connected ? (
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 text-[12px] text-green-1 font-medium"><Icon name="check-circle-2" size={14} />Connected</span>
                      <button className="btn btn-ghost text-[11px]" onClick={() => setConfirmDisconnect(int.key)}>Disconnect</button>
                    </div>
                  ) : (
                    <button className="btn btn-primary text-[12px]" onClick={() => { setIntegration(int.key, true); showToast('success', `${int.name} connected`); }}>
                      <Icon name="plug" size={13} />Connect
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!confirmDisconnect}
        onClose={() => setConfirmDisconnect('')}
        title="Disconnect Integration"
        message={`Disconnect ${INTEGRATIONS.find(i=>i.key===confirmDisconnect)?.name || 'this integration'}?`}
        danger
        onConfirm={() => { setIntegration(confirmDisconnect, false); showToast('info', 'Integration disconnected'); setConfirmDisconnect(''); }}
      />
    </div>
  );
}

// suppress unused import warnings
void MiniRing;

// ─── Placeholder Pages ────────────────────────────────────────────────────────

export function FilingPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Regulatory Filing</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Manage submissions across CSRD, Verra, ACR and more</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="file-text" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Regulatory Filing</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Submit and track regulatory filings across CSRD, Verra VCS, ACR, EU CAP and more frameworks.
        </div>
      </div>
    </div>
  );
}

export function ESGPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Sustainability & ESG</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Track environmental, social, and governance metrics across your operations</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="leaf" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Sustainability & ESG</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Monitor ESG compliance, biodiversity indicators, soil health trends, and sustainability disclosures in one place.
        </div>
      </div>
    </div>
  );
}

export function CarbonPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Carbon & MRV</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Measure, report, and verify carbon sequestration across your fields</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="activity" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Carbon & MRV</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Automated carbon MRV workflows with soil organic carbon tracking, credit projections, and registry-ready reporting.
        </div>
      </div>
    </div>
  );
}

export function VerificationPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Verification</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Third-party audit trails and verification status for all frameworks</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="shield" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Verification</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Manage third-party verification workflows, audit documentation, and verification status across Verra, ACR, and CSRD frameworks.
        </div>
      </div>
    </div>
  );
}

export function CopilotPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>AI Copilot</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Ask questions about your fields, compliance, and soil data</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="bot" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>AI Copilot</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Ask natural language questions about your soil data, compliance status, carbon credits, and agronomic recommendations — powered by AI.
        </div>
      </div>
    </div>
  );
}

export function AnalyticsPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Analytics</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Deep-dive analytics across fields, parameters, and time periods</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="bar-chart-2" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Analytics</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Explore historical trends, cross-field comparisons, parameter correlations, and predictive soil health analytics.
        </div>
      </div>
    </div>
  );
}

export function WorkflowPage() {
  return (
    <div>
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text)', margin: 0 }}>Workflow</h1>
          <div style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Automate tasks, approvals, and field management workflows</div>
        </div>
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '60px 40px', textAlign: 'center' }}>
        <Icon name="check-square" size={40} style={{ color: 'var(--a3)', marginBottom: 16 }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Workflow</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          Build automated workflows for soil testing schedules, compliance reminders, agronomic action approvals, and team task management.
        </div>
      </div>
    </div>
  );
}
