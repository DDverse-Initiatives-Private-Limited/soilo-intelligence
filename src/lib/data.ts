export const TEST_LOCATIONS = [
  { id: 'CHI', city: 'Chicago',       state: 'IL', x: 64.0, y: 36.0, status: 'healthy',  tests: 847 },
  { id: 'AMS', city: 'Ames',          state: 'IA', x: 56.0, y: 38.0, status: 'healthy',  tests: 623 },
  { id: 'LNK', city: 'Lincoln',       state: 'NE', x: 50.0, y: 42.0, status: 'healthy',  tests: 541 },
  { id: 'IND', city: 'Indianapolis',  state: 'IN', x: 68.0, y: 43.0, status: 'moderate', tests: 389 },
  { id: 'CMH', city: 'Columbus',      state: 'OH', x: 73.0, y: 41.0, status: 'healthy',  tests: 412 },
  { id: 'MCI', city: 'Kansas City',   state: 'MO', x: 55.0, y: 48.0, status: 'healthy',  tests: 334 },
  { id: 'MEM', city: 'Memphis',       state: 'TN', x: 62.0, y: 58.0, status: 'moderate', tests: 287 },
  { id: 'DAL', city: 'Dallas',        state: 'TX', x: 52.5, y: 67.0, status: 'attention', tests: 198 },
  { id: 'FAT', city: 'Fresno',        state: 'CA', x: 10.0, y: 53.0, status: 'healthy',  tests: 445 },
  { id: 'PDX', city: 'Portland',      state: 'OR', x: 9.5,  y: 22.0, status: 'moderate', tests: 156 },
  { id: 'RDU', city: 'Raleigh',       state: 'NC', x: 80.0, y: 53.0, status: 'healthy',  tests: 267 },
  { id: 'FAR', city: 'Fargo',         state: 'ND', x: 49.0, y: 22.0, status: 'healthy',  tests: 312 },
];

export const FIELDS = [
  { id: 'F-A7',  loc: 'Chicago, IL',      acres: 142, crop: 'Corn',    tested: '2 min ago',  health: 84, pH: 6.4, oc: 2.4, status: 'Active'   },
  { id: 'F-B3',  loc: 'Ames, IA',         acres:  45, crop: 'Soybean', tested: 'Yesterday',  health: 81, pH: 6.6, oc: 2.2, status: 'Active'   },
  { id: 'F-C12', loc: 'Fresno, CA',       acres: 220, crop: 'Alfalfa', tested: '5 hrs ago',  health: 88, pH: 7.0, oc: 2.8, status: 'Active'   },
  { id: 'F-D2',  loc: 'Dallas, TX',       acres: 310, crop: 'Cotton',  tested: '14 min ago', health: 52, pH: 5.8, oc: 1.1, status: 'Attention'},
  { id: 'F-E9',  loc: 'Lincoln, NE',      acres:  95, crop: 'Corn',    tested: '6 hrs ago',  health: 79, pH: 6.5, oc: 2.0, status: 'Active'   },
  { id: 'F-G4',  loc: 'Indianapolis, IN', acres: 178, crop: 'Soybean', tested: '1 day ago',  health: 67, pH: 6.0, oc: 1.6, status: 'Moderate' },
  { id: 'F-H1',  loc: 'Columbus, OH',     acres:  84, crop: 'Wheat',   tested: '2 days ago', health: 82, pH: 6.7, oc: 2.3, status: 'Active'   },
  { id: 'F-K6',  loc: 'Memphis, TN',      acres: 156, crop: 'Cotton',  tested: '12 hrs ago', health: 64, pH: 5.9, oc: 1.4, status: 'Moderate' },
  { id: 'F-L11', loc: 'Kansas City, MO',  acres:  72, crop: 'Wheat',   tested: '3 hrs ago',  health: 80, pH: 6.6, oc: 2.1, status: 'Active'   },
  { id: 'F-M5',  loc: 'Raleigh, NC',      acres: 118, crop: 'Soybean', tested: '4 hrs ago',  health: 76, pH: 5.7, oc: 1.9, status: 'Moderate' },
  { id: 'F-N8',  loc: 'Portland, OR',     acres:  60, crop: 'Wheat',   tested: '2 days ago', health: 69, pH: 6.2, oc: 1.7, status: 'Moderate' },
  { id: 'F-P10', loc: 'Fargo, ND',        acres: 205, crop: 'Corn',    tested: '8 hrs ago',  health: 86, pH: 6.8, oc: 2.6, status: 'Active'   },
];

export const ACTIVITY = [
  { t: '2 min ago',  kind: 'test',   text: 'Test completed',   sub: 'Chicago, IL · Field A7 · Organic Carbon 2.4%', tone: 'green' },
  { t: '14 min ago', kind: 'alert',  text: 'Alert triggered',  sub: 'Dallas, TX · pH below threshold (5.8)',         tone: 'red'   },
  { t: '1 hr ago',   kind: 'device', text: 'New device online', sub: 'Soilo Essence · SE-2847',                      tone: 'green' },
  { t: '3 hrs ago',  kind: 'report', text: 'Report generated', sub: 'Q1 2026 Soil Health Summary',                   tone: 'mute'  },
  { t: '5 hrs ago',  kind: 'test',   text: 'Test completed',   sub: 'Fresno, CA · Field C12 · NPK Optimal',          tone: 'green' },
  { t: 'Yesterday',  kind: 'field',  text: 'New field added',  sub: 'Ames, IA · Field B3 · 45 acres',                tone: 'mute'  },
];

export const CARBON_TREND = [
  { season: 'Season 1', oc: 0.9 },
  { season: 'Season 2', oc: 1.3 },
  { season: 'Season 3', oc: 1.8 },
  { season: 'Season 4', oc: 2.4 },
];

export const PARAM_DISTRIBUTION = [
  { p: 'pH',             optimal: 78, moderate: 18, deficient:  4 },
  { p: 'Temperature',    optimal: 88, moderate:  9, deficient:  3 },
  { p: 'Moisture',       optimal: 71, moderate: 22, deficient:  7 },
  { p: 'EC',             optimal: 74, moderate: 20, deficient:  6 },
  { p: 'Organic Carbon', optimal: 62, moderate: 28, deficient: 10 },
  { p: 'Nitrogen',       optimal: 69, moderate: 22, deficient:  9 },
  { p: 'Phosphorus',     optimal: 73, moderate: 19, deficient:  8 },
  { p: 'Potassium',      optimal: 77, moderate: 16, deficient:  7 },
];

export const REGIONAL = [
  { region: 'Midwest',   current: 84, previous: 78 },
  { region: 'South',     current: 67, previous: 64 },
  { region: 'West',      current: 79, previous: 76 },
  { region: 'Northeast', current: 74, previous: 71 },
  { region: 'Plains',    current: 81, previous: 77 },
];

const months = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'];
const phArr  = [6.1,6.2,6.2,6.3,6.3,6.4,6.4,6.4,6.5,6.5,6.4,6.4];
const ocArr  = [1.6,1.7,1.8,1.9,1.9,2.0,2.0,2.1,2.2,2.3,2.3,2.4];
const npkArr = [54,56,57,58,60,61,63,64,66,67,68,70];
export const TREND_12 = months.map((m, i) => ({ month: m, pH: phArr[i], oc: ocArr[i], npk: npkArr[i] }));

export const RECOMMENDATIONS = [
  { id: 'R-001', field: 'F-D2',  loc: 'Dallas, TX',       urgency: 'High',   param: 'pH',            framework: '', action: 'Apply agricultural lime (2.5 t/acre) before next planting. Current pH 5.8 is below optimal range for cotton.', yield: '+18%', cost: '$640',  ts: '2h ago',  status: 'Pending'  },
  { id: 'R-002', field: 'F-K6',  loc: 'Memphis, TN',      urgency: 'High',   param: 'Zinc',          framework: '', action: 'Foliar zinc sulphate application (1.2 kg/acre) recommended within 10 days. 67% of regional fields show similar deficiency.', yield: '+12%', cost: '$210', ts: '6h ago', status: 'Pending' },
  { id: 'R-003', field: 'F-G4',  loc: 'Indianapolis, IN', urgency: 'Medium', param: 'Organic Carbon', framework: '', action: 'Cover crop rotation with cereal rye recommended for winter season to build soil organic carbon.', yield: '+7%', cost: '$380', ts: '1d ago', status: 'Applied'  },
  { id: 'R-004', field: 'F-N8',  loc: 'Portland, OR',     urgency: 'Medium', param: 'Moisture',       framework: '', action: 'Adjust drip irrigation schedule to 2× weekly. Current moisture trending below 30% threshold.', yield: '+9%', cost: '$120', ts: '1d ago', status: 'Pending' },
  { id: 'R-005', field: 'F-M5',  loc: 'Raleigh, NC',      urgency: 'High',   param: 'pH',             framework: '', action: 'Lime application (1.8 t/acre) within 3 weeks. pH trending acidic across 4 fields in this region.', yield: '+14%', cost: '$420', ts: '2d ago', status: 'Pending' },
];

export const COMPLIANCE_RECS = [
  { id: 'CR-001', field: 'F-A7',  loc: 'Chicago, IL',     framework: 'ESRS E4 threshold',         urgency: 'High',   param: 'Organic Carbon', action: 'Increase testing frequency to quarterly. CSRD ESRS E4 disclosure requires Q-on-Q sequestration data.', yield: 'n/a', cost: '$80',  ts: '3h ago', status: 'Pending' },
  { id: 'CR-002', field: 'F-K6',  loc: 'Memphis, TN',     framework: 'Verra VCS VM0042',          urgency: 'High',   param: 'Geo-tagging',    action: 'Re-survey field boundary GPS points. Verra requires <5m accuracy; current variance is 8m.', yield: 'n/a', cost: '$120', ts: '1d ago', status: 'Pending' },
  { id: 'CR-003', field: 'F-D2',  loc: 'Dallas, TX',      framework: 'ACR monitoring requirement', urgency: 'Medium', param: 'pH',             action: 'Apply lime per ACR Soil Enrichment Protocol corrective action guidance.', yield: '+18%', cost: '$640', ts: '2d ago', status: 'Pending' },
  { id: 'CR-004', field: 'F-N8',  loc: 'Portland, OR',    framework: 'EU CAP Eco-Scheme',         urgency: 'Medium', param: 'Moisture',       action: 'Document irrigation schedule changes in audit log. Required for CAP eco-scheme verification audit.', yield: 'n/a', cost: '$0', ts: '3d ago', status: 'Pending' },
  { id: 'CR-005', field: 'F-M5',  loc: 'Raleigh, NC',     framework: 'ESRS E2 threshold',         urgency: 'Low',    param: 'pH',             action: 'Add pH trend annotation to ESRS E2 Soil Pollution disclosure.', yield: 'n/a', cost: '$0', ts: '5d ago', status: 'Applied' },
];

export const DEVICES = (() => {
  const list = [];
  const cities = TEST_LOCATIONS;
  for (let i = 0; i < 24; i++) {
    const isEss = i % 2 === 0;
    const offline = [3, 7, 13, 18, 22].includes(i);
    const city = cities[i % cities.length];
    list.push({
      id: (isEss ? 'SE-' : 'SS-') + (2800 + i * 7),
      sku: isEss ? 'Soilo Essence' : 'Soilo Scout',
      loc: `${city.city}, ${city.state}`,
      online: !offline,
      battery: offline ? 0 : 40 + ((i * 17) % 55),
      signal: offline ? 0 : 2 + (i % 3),
      sync: offline ? '2 days ago' : ['12m ago', '34m ago', '1h ago', '2h ago', '3h ago'][i % 5],
      tests: offline ? 0 : 20 + ((i * 13) % 80),
    });
  }
  return list;
})();

export const REPORTS = [
  { name: 'Q1 2026 Soil Health Summary',          type: 'Soil Health Summary', date: 'Apr 12, 2026', fields: 24, fmt: 'PDF',   size: '2.4 MB' },
  { name: 'Carbon MRV Verification — March 2026', type: 'Carbon MRV Report',   date: 'Apr 02, 2026', fields: 18, fmt: 'PDF',   size: '4.1 MB' },
  { name: 'Chicago Region Parameter Analysis',    type: 'Parameter Analysis',  date: 'Mar 28, 2026', fields:  6, fmt: 'Excel', size: '880 KB' },
  { name: 'Fleet Performance — March 2026',       type: 'Fleet Performance',   date: 'Mar 22, 2026', fields: 24, fmt: 'PDF',   size: '1.2 MB' },
  { name: 'Texas Cotton Belt — pH Audit',         type: 'Custom',              date: 'Mar 18, 2026', fields:  4, fmt: 'PDF',   size: '760 KB' },
];

export const ALERTS = [
  { sev: 'critical', title: 'pH critically low',             field: 'F-D2', loc: 'Dallas, TX',       param: 'pH 5.8 (threshold 6.0)',      t: '14 min ago', resolved: false },
  { sev: 'critical', title: 'Verra VCS verification window', field: '—',    loc: '3 fields below min freq', param: 'Opens in 23 days',      t: '1 hr ago',   resolved: false },
  { sev: 'critical', title: 'Device offline > 24h',          field: '—',    loc: 'Memphis, TN',      param: 'SS-2891 last seen 26h ago',   t: '1 hr ago',   resolved: false },
  { sev: 'warning',  title: 'ESRS E4 data gap',              field: 'F-D3', loc: 'Dallas, TX',       param: 'Organic Carbon — 45d since last test', t: '2 hrs ago', resolved: false },
  { sev: 'warning',  title: 'Zinc deficiency rising',        field: 'F-K6', loc: 'Memphis, TN',      param: 'Foliar application pending',  t: '5 hrs ago',  resolved: false },
  { sev: 'info',     title: 'New device registered',         field: '—',    loc: 'Ames, IA',         param: 'SE-2884 activated',           t: '8 hrs ago',  resolved: true  },
];

export const INSIGHTS_AI = [
  { icon: 'alert-triangle', headline: 'Zinc deficiency pattern detected across Texas fields',    body: 'Recommend foliar zinc application before next planting cycle. 4 fields affected, est. yield uplift +12%.' },
  { icon: 'trending-up',    headline: 'Organic carbon improving consistently in the Midwest',   body: 'Current trajectory suggests carbon credit eligibility by Season 6 — keep current cover-crop rotation.' },
  { icon: 'droplets',       headline: 'pH levels in North Carolina fields trending acidic',     body: 'Lime application recommended for 4 fields within the next 3 weeks to avoid yield penalty.' },
];

export const NAV = [
  { key: 'overview',        label: 'Overview',          icon: 'layout-dashboard', badge: null       },
  { key: 'filing',          label: 'Regulatory Filing', icon: 'file-text',        badge: null       },
  { key: 'esg',             label: 'Sustainability & ESG', icon: 'leaf',           badge: null       },
  { key: 'carbon',          label: 'Carbon & MRV',      icon: 'activity',         badge: null       },
  { key: 'verification',    label: 'Verification',      icon: 'shield',           badge: null       },
  { key: 'fields',          label: 'Fields & Sites',    icon: 'map-pin',          badge: null       },
  { key: 'fleet',           label: 'Fleet',             icon: 'cpu',              badge: null       },
  { key: 'insights',        label: 'Insights',          icon: 'trending-up',      badge: null       },
  { key: 'recommendations', label: 'Recommendations',   icon: 'sparkles',         badge: null       },
  { key: 'reports',         label: 'Reports',           icon: 'file-text',        badge: null       },
  { key: 'copilot',         label: 'AI Copilot',        icon: 'bot',              badge: null       },
  { key: 'analytics',       label: 'Analytics',         icon: 'bar-chart-2',      badge: null       },
  { key: 'workflow',        label: 'Workflow',          icon: 'check-square',     badge: null       },
  { key: 'alerts',          label: 'Alerts',            icon: 'bell',             badge: 'alerts'   },
  { key: 'settings',        label: 'Settings',          icon: 'settings',         badge: null       },
];

export const FRAMEWORKS = [
  { id: 'csrd', name: 'EU CSRD / ESRS E4',         region: 'EU',     status: 'Active',        last: 'Mar 28, 2026', next: 'Dec 31, 2026', completeness: 78, color: '#60A5FA' },
  { id: 'vcs',  name: 'Verra VCS VM0042',           region: 'Global', status: 'Active',        last: 'Feb 15, 2026', next: 'Aug 15, 2026', completeness: 91, color: '#4ADE80' },
  { id: 'acr',  name: 'American Carbon Registry',   region: 'USA',    status: 'Active',        last: 'Mar 30, 2026', next: 'Mar 31, 2027', completeness: 85, color: '#F59E0B' },
  { id: 'cap',  name: 'EU CAP Eco-Schemes',         region: 'EU',     status: 'Pending Setup', last: '—',            next: 'Dec 31, 2026', completeness: 34, color: '#A78BFA' },
  { id: 'sfi',  name: 'UK SFI',                     region: 'UK',     status: 'Not Started',   last: '—',            next: 'Oct 31, 2026', completeness: 0,  color: '#6B7280' },
];

export const FILING_DEADLINES = [
  { name: 'USDA Conservation',    month: 1,  due: 'Jun 1, 2026',   state: 'amber' },
  { name: 'Verra VCS',            month: 3,  due: 'Aug 15, 2026',  state: 'green' },
  { name: 'UK SFI',               month: 5,  due: 'Oct 31, 2026',  state: 'green' },
  { name: 'EU CAP Eco-Scheme',    month: 7,  due: 'Dec 31, 2026',  state: 'green' },
  { name: 'CSRD Annual',          month: 7,  due: 'Dec 31, 2026',  state: 'green' },
  { name: 'ACR Annual Monitoring', month: 10, due: 'Mar 31, 2027', state: 'green' },
];

export const PARAM_COMPLIANCE = [
  ['pH',             1,1,1,1,1,1,1,1,1],
  ['Temperature',    1,1,1,1,1,1,0,1,0],
  ['Moisture',       1,0,1,1,1,1,1,1,1],
  ['EC',             1,1,0,1,1,1,0,0,1],
  ['Organic Carbon', 1,1,1,1,1,1,1,1,1],
  ['Nitrogen',       1,0,1,1,1,1,1,1,1],
  ['Phosphorus',     1,0,1,1,1,1,1,1,1],
  ['Potassium',      1,0,1,1,1,1,1,1,1],
  ['Boron',          0,0,1,0,0,0,0,1,0],
  ['Zinc',           0,1,1,1,1,1,0,1,0],
];

export const AUDIT_TRAIL = [
  { ts: 'May 11, 2026 14:32', type: 'Test Conducted',   field: 'F-A7', param: 'Organic Carbon', value: '2.4%',     status: 'Verified' },
  { ts: 'May 11, 2026 11:08', type: 'Report Generated', field: '—',    param: 'CSRD ESRS E4',   value: 'Q1 export', status: 'Verified' },
  { ts: 'May 10, 2026 22:14', type: 'Alert Triggered',  field: 'F-D2', param: 'pH',             value: '5.8',      status: 'Flagged'  },
  { ts: 'May 10, 2026 18:42', type: 'Test Conducted',   field: 'F-K6', param: 'Zinc',           value: '0.6 ppm',  status: 'Flagged'  },
  { ts: 'May 10, 2026 09:21', type: 'Framework Updated',field: '—',    param: 'Verra VCS',      value: 'v1.1→1.2', status: 'Verified' },
  { ts: 'May 09, 2026 16:55', type: 'Test Conducted',   field: 'F-C12', param: 'NPK',           value: '24-18-12', status: 'Verified' },
];

export const REPORT_TYPES = [
  'Soil Health Summary', 'Carbon MRV Report', 'Parameter Analysis', 'Fleet Performance', 'Custom',
  'ESRS E4 Biodiversity Report', 'ESRS E2 Pollution Monitoring', 'Verra VCS MRV Verification',
  'ACR Annual Monitoring', 'EU CAP Eco-Scheme Report', 'UK SFI Assessment',
  'USDA Conservation Compliance', 'Corporate CSRD Pilot Summary',
];
