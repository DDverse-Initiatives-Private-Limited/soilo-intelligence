'use client';

import { useState, useEffect, useCallback, ReactNode, KeyboardEvent } from 'react';
import { Icon } from './ui';
import { useStore, useToast, Field, Device } from '@/lib/store';
import { REPORT_TYPES } from '@/lib/data';

// ─── Generic Modal Wrapper ──────────────────────────────────────────────────

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: number;
}

export function Modal({ open, onClose, title, children, width = 480 }: ModalProps) {
  const handleKey = useCallback((e: globalThis.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, handleKey]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ width, maxWidth: 'calc(100vw - 40px)' }}
           onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-1)' }}>{title}</div>
          <button onClick={onClose} className="modal-close">
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="modal-body scroll-y" style={{ maxHeight: 'calc(90vh - 80px)' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── Confirmation Dialog ─────────────────────────────────────────────────────

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  danger?: boolean;
}

export function ConfirmModal({ open, onClose, onConfirm, title, message, danger }: ConfirmModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} width={400}>
      <div style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 24 }}>{message}</div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary"
                style={danger ? { background: 'var(--danger)', color: '#fff' } : {}}
                onClick={() => { onConfirm(); onClose(); }}>
          Confirm
        </button>
      </div>
    </Modal>
  );
}

// ─── Add Field Modal ─────────────────────────────────────────────────────────

interface AddFieldModalProps { open: boolean; onClose: () => void; }

export function AddFieldModal({ open, onClose }: AddFieldModalProps) {
  const { addField } = useStore();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: '', city: '', country: '', acreage: '', crop: 'Corn', lat: '', lng: '', notes: ''
  });
  const [err, setErr] = useState('');

  function set(k: string, v: string) { setForm(p => ({ ...p, [k]: v })); setErr(''); }

  function submit() {
    if (!form.name.trim() || !form.city.trim() || !form.country.trim()) {
      setErr('Field name, city, and country are required.');
      return;
    }
    addField({
      name: form.name.trim(),
      city: form.city.trim(),
      country: form.country.trim(),
      acreage: parseFloat(form.acreage) || 0,
      crop: form.crop,
      lat: parseFloat(form.lat) || 0,
      lng: parseFloat(form.lng) || 0,
      notes: form.notes.trim(),
    });
    showToast('success', 'Field added', `${form.name} has been added to your fields.`);
    setForm({ name: '', city: '', country: '', acreage: '', crop: 'Corn', lat: '', lng: '', notes: '' });
    onClose();
  }

  const crop_opts = ['Corn', 'Wheat', 'Soybean', 'Cotton', 'Alfalfa', 'Rice', 'Other'];

  return (
    <Modal open={open} onClose={onClose} title="Add New Field">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Field Name *">
          <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. North Pasture A" />
        </FormField>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <FormField label="City *">
            <input className="input" value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Chicago" />
          </FormField>
          <FormField label="Country *">
            <input className="input" value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. USA" />
          </FormField>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <FormField label="Acreage">
            <input className="input" type="number" value={form.acreage} onChange={e => set('acreage', e.target.value)} placeholder="e.g. 142" />
          </FormField>
          <FormField label="Crop Type">
            <select className="input" value={form.crop} onChange={e => set('crop', e.target.value)}>
              {crop_opts.map(c => <option key={c}>{c}</option>)}
            </select>
          </FormField>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <FormField label="Latitude">
            <input className="input" type="number" step="any" value={form.lat} onChange={e => set('lat', e.target.value)} placeholder="e.g. 41.85" />
          </FormField>
          <FormField label="Longitude">
            <input className="input" type="number" step="any" value={form.lng} onChange={e => set('lng', e.target.value)} placeholder="e.g. -87.65" />
          </FormField>
        </div>
        <FormField label="Notes">
          <textarea className="input" rows={3} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Optional notes about this field…" style={{ resize: 'none' }} />
        </FormField>
        {err && <div style={{ color: 'var(--danger)', fontSize: 12 }}>{err}</div>}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Add Field</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── Add Device Modal ────────────────────────────────────────────────────────

interface AddDeviceModalProps { open: boolean; onClose: () => void; }

export function AddDeviceModal({ open, onClose }: AddDeviceModalProps) {
  const { addDevice, fields } = useStore();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    sku: 'Soilo Scout' as Device['sku'],
    assignedField: '',
    serialNumber: '',
    purchaseDate: '',
  });
  const [err, setErr] = useState('');

  function set(k: string, v: string) { setForm(p => ({ ...p, [k]: v })); setErr(''); }

  function submit() {
    if (!form.serialNumber.trim()) { setErr('Serial number is required.'); return; }
    addDevice({
      sku: form.sku,
      assignedField: form.assignedField || 'Unassigned',
      serialNumber: form.serialNumber.trim(),
      purchaseDate: form.purchaseDate,
    });
    showToast('success', 'Device registered', `${form.sku} has been added to your fleet.`);
    setForm({ sku: 'Soilo Scout', assignedField: '', serialNumber: '', purchaseDate: '' });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Register New Device">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="SKU">
          <select className="input" value={form.sku} onChange={e => set('sku', e.target.value as Device['sku'])}>
            <option>Soilo Scout</option>
            <option>Soilo Essence</option>
          </select>
        </FormField>
        <FormField label="Assigned Field">
          <select className="input" value={form.assignedField} onChange={e => set('assignedField', e.target.value)}>
            <option value="">Unassigned</option>
            {fields.map(f => <option key={f.id} value={f.id}>{f.name} — {f.city}</option>)}
          </select>
        </FormField>
        <FormField label="Serial Number *">
          <input className="input" value={form.serialNumber} onChange={e => set('serialNumber', e.target.value)} placeholder="e.g. SN-2024-00142" />
        </FormField>
        <FormField label="Purchase Date">
          <input className="input" type="date" value={form.purchaseDate} onChange={e => set('purchaseDate', e.target.value)} />
        </FormField>
        {err && <div style={{ color: 'var(--danger)', fontSize: 12 }}>{err}</div>}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Register Device</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── Field Detail Modal ──────────────────────────────────────────────────────

interface FieldDetailModalProps { open: boolean; onClose: () => void; field: Field | null; }

export function FieldDetailModal({ open, onClose, field }: FieldDetailModalProps) {
  if (!field) return null;
  return (
    <Modal open={open} onClose={onClose} title={field.name} width={560}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <InfoChip label="Location" value={`${field.city}, ${field.country}`} />
          <InfoChip label="Acreage" value={`${field.acreage} acres`} />
          <InfoChip label="Crop" value={field.crop} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <InfoChip label="Health Score" value={String(field.health)} />
          <InfoChip label="pH" value={String(field.pH)} />
          <InfoChip label="Organic Carbon" value={`${field.oc}%`} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <InfoChip label="GPS Lat" value={field.lat ? String(field.lat) : '—'} />
          <InfoChip label="GPS Lng" value={field.lng ? String(field.lng) : '—'} />
        </div>
        {field.notes && (
          <div>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-mute)', marginBottom: 6 }}>Notes</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', background: 'var(--bg-1)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px' }}>{field.notes}</div>
          </div>
        )}
        <InfoChip label="Status" value={field.status} />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── Initiate Test Modal ─────────────────────────────────────────────────────

interface InitiateTestModalProps { open: boolean; onClose: () => void; field: Field | null; }

export function InitiateTestModal({ open, onClose, field }: InitiateTestModalProps) {
  const { devices } = useStore();
  const { showToast } = useToast();
  const [selected, setSelected] = useState('');

  function submit() {
    showToast('success', 'Test initiated', `Test queued for ${field?.name || 'field'}.`);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Initiate Test" width={400}>
      <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 16 }}>
        Field: <strong style={{ color: 'var(--text-1)' }}>{field?.name}</strong>
      </div>
      <FormField label="Select Device">
        <select className="input" value={selected} onChange={e => setSelected(e.target.value)}>
          <option value="">— Choose a device —</option>
          {devices.filter(d => d.online).map(d => (
            <option key={d.id} value={d.id}>{d.id} · {d.sku}</option>
          ))}
          {devices.filter(d => d.online).length === 0 && <option disabled>No devices online</option>}
        </select>
      </FormField>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={submit}>Confirm Test</button>
      </div>
    </Modal>
  );
}

// ─── Device Reassign Modal ───────────────────────────────────────────────────

interface ReassignModalProps { open: boolean; onClose: () => void; device: Device | null; }

export function ReassignModal({ open, onClose, device }: ReassignModalProps) {
  const { fields, reassignDevice } = useStore();
  const { showToast } = useToast();
  const [selected, setSelected] = useState('');

  function submit() {
    if (device) reassignDevice(device.id, selected || 'Unassigned');
    showToast('success', 'Device reassigned');
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Reassign Device" width={400}>
      <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 16 }}>
        Device: <strong style={{ color: 'var(--text-1)' }}>{device?.id}</strong>
      </div>
      <FormField label="Assign to Field">
        <select className="input" value={selected} onChange={e => setSelected(e.target.value)}>
          <option value="">Unassigned</option>
          {fields.map(f => <option key={f.id} value={f.id}>{f.name} — {f.city}</option>)}
        </select>
      </FormField>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={submit}>Reassign</button>
      </div>
    </Modal>
  );
}

// ─── Setup Framework Modal ───────────────────────────────────────────────────

interface SetupFrameworkModalProps { open: boolean; onClose: () => void; framework: string; }

export function SetupFrameworkModal({ open, onClose, framework }: SetupFrameworkModalProps) {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');

  function submit() {
    showToast('success', 'Framework setup saved', `${framework} enrollment initiated.`);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={`Setup: ${framework}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Framework">
          <input className="input" value={framework} readOnly style={{ opacity: 0.7 }} />
        </FormField>
        <FormField label="Contact Email">
          <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="compliance@yourorg.com" />
        </FormField>
        <FormField label="Enrollment Date">
          <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </FormField>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Save Setup</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── All 16 Parameters Modal ─────────────────────────────────────────────────

const ALL_16_PARAMS = [
  { name: 'pH',              unit: '',        optimal: '6.2–7.0' },
  { name: 'Organic Carbon',  unit: '%',       optimal: '2.0–5.0%' },
  { name: 'Nitrogen',        unit: '%',       optimal: '0.15–0.30%' },
  { name: 'Phosphorus',      unit: 'ppm',     optimal: '15–50 ppm' },
  { name: 'Potassium',       unit: 'ppm',     optimal: '150–250 ppm' },
  { name: 'EC',              unit: 'dS/m',    optimal: '0.2–1.0 dS/m' },
  { name: 'Moisture',        unit: '%',       optimal: '20–35%' },
  { name: 'Temperature',     unit: '°C',      optimal: '10–25°C' },
  { name: 'Zinc',            unit: 'ppm',     optimal: '1.0–3.0 ppm' },
  { name: 'Boron',           unit: 'ppm',     optimal: '0.5–2.0 ppm' },
  { name: 'Sulphur',         unit: 'ppm',     optimal: '10–30 ppm' },
  { name: 'Iron',            unit: 'ppm',     optimal: '2.5–5.0 ppm' },
  { name: 'Manganese',       unit: 'ppm',     optimal: '1.0–4.0 ppm' },
  { name: 'Copper',          unit: 'ppm',     optimal: '0.5–2.0 ppm' },
  { name: 'Calcium',         unit: 'meq/100g', optimal: '5–20 meq/100g' },
  { name: 'Magnesium',       unit: 'meq/100g', optimal: '1–5 meq/100g' },
];

interface Params16ModalProps { open: boolean; onClose: () => void; }

export function Params16Modal({ open, onClose }: Params16ModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="All 16 Soil Parameters" width={560}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {ALL_16_PARAMS.map((p, i) => (
          <div key={p.name} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 8,
            background: i % 2 === 0 ? 'var(--bg-1)' : 'transparent',
          }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)' }}>{p.name}</span>
              {p.unit && <span style={{ fontSize: 11, color: 'var(--text-mute)', marginLeft: 6 }}>({p.unit})</span>}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Optimal: {p.optimal}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <button className="btn btn-ghost" onClick={onClose}>Close</button>
      </div>
    </Modal>
  );
}

// ─── Generate Report Modal ───────────────────────────────────────────────────

interface GenerateReportModalProps {
  open: boolean;
  onClose: () => void;
  preselectedType?: string;
}

export function GenerateReportModal({ open, onClose, preselectedType }: GenerateReportModalProps) {
  const { addReport, updateReport, fields } = useStore();
  const { showToast } = useToast();
  const [type, setType] = useState(preselectedType || REPORT_TYPES[0]);
  const [fmt, setFmt] = useState('PDF');
  const [fieldSel, setFieldSel] = useState('all');
  const [range, setRange] = useState('Last 30 days');
  const [err, setErr] = useState('');

  useEffect(() => { if (preselectedType) setType(preselectedType); }, [preselectedType]);

  function submit() {
    if (fields.length === 0) { setErr('Add at least one field before generating a report.'); return; }
    const id = addReport({
      name: `${type} — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
      type, format: fmt,
      fields: fieldSel === 'all' ? fields.length : 1,
    });
    showToast('info', 'Generating report…', 'Your report will be ready in a moment.');
    onClose();
    setTimeout(() => {
      updateReport(id, { status: 'Ready', size: `${(1 + Math.random() * 3).toFixed(1)} MB` });
      showToast('success', 'Report ready', `${type} has been generated.`);
    }, 2500);
  }

  return (
    <Modal open={open} onClose={onClose} title="Generate Report">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FormField label="Report Type">
          <select className="input" value={type} onChange={e => { setType(e.target.value); setErr(''); }}>
            {REPORT_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </FormField>
        <FormField label="Date Range">
          <select className="input" value={range} onChange={e => setRange(e.target.value)}>
            {['Last 30 days', 'This quarter', 'This year', 'Custom'].map(r => <option key={r}>{r}</option>)}
          </select>
        </FormField>
        <FormField label="Fields">
          <select className="input" value={fieldSel} onChange={e => setFieldSel(e.target.value)}>
            <option value="all">All fields ({fields.length})</option>
            {fields.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </FormField>
        <FormField label="Format">
          <div style={{ display: 'flex', gap: 8 }}>
            {['PDF', 'Excel', 'CSV', 'JSON'].map(f => (
              <button key={f} onClick={() => setFmt(f)} className="btn btn-ghost"
                      style={{ flex: 1, justifyContent: 'center', fontSize: 12,
                               ...(fmt === f ? { borderColor: 'var(--green-1)', color: 'var(--green-1)' } : {}) }}>
                {f}
              </button>
            ))}
          </div>
        </FormField>
        {err && <div style={{ color: 'var(--danger)', fontSize: 12 }}>{err}</div>}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8 }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}><Icon name="sparkles" size={13} />Generate</button>
        </div>
      </div>
    </Modal>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-mute)' }}>{label}</label>
      {children}
    </div>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ background: 'var(--bg-1)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px' }}>
      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-mute)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)' }}>{value}</div>
    </div>
  );
}

// ─── Toggle Component ─────────────────────────────────────────────────────────

interface ToggleProps { checked: boolean; onChange: (v: boolean) => void; }

export function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <div onClick={() => onChange(!checked)}
         style={{
           width: 36, height: 20, borderRadius: 999, position: 'relative', cursor: 'pointer',
           background: checked ? 'var(--green-1)' : 'var(--bg-3)',
           border: '1px solid var(--border)',
           transition: 'background .15s',
           flexShrink: 0,
         }}>
      <span style={{
        position: 'absolute', top: 2,
        width: 14, height: 14, borderRadius: '50%',
        background: checked ? '#042510' : 'var(--text-mute)',
        left: checked ? 18 : 2,
        transition: 'left .15s, background .15s',
      }} />
    </div>
  );
}
