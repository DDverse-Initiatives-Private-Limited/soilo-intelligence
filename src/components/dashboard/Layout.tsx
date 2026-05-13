'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { NAV } from '@/lib/data';
import { Icon, Logo, ThemeProvider, useTheme } from './ui';
import { useStore, useToast } from '@/lib/store';

interface SidebarProps { current: string; onNav: (k: string) => void; collapsed: boolean; setCollapsed: (fn: (c: boolean) => boolean) => void }

function Sidebar({ current, onNav, collapsed, setCollapsed }: SidebarProps) {
  return (
    <aside className="flex flex-col bg-1 border-r b-border shrink-0" style={{ width: collapsed ? 60 : 220, transition: 'width .2s' }}>
      <nav className="flex-1 px-2.5 py-4 flex flex-col gap-0.5">
        {NAV.map(item => (
          <button key={item.key} onClick={() => onNav(item.key)}
                  className={'nav-item ' + (current === item.key ? 'active' : '')}
                  title={collapsed ? item.label : ''}>
            <Icon name={item.icon} size={17} />
            {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
            {!collapsed && item.badge && <span className="pill pill-red text-[10px] px-1.5 py-0">{item.badge}</span>}
          </button>
        ))}
      </nav>
      <div className="px-2.5 pb-3">
        <div className="divider mb-3" />
        {!collapsed ? (
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-2 border b-border">
            <div className="w-8 h-8 rounded-md flex items-center justify-center text-[12px] font-semibold" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>DD</div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-semibold text-1 truncate">DDverse Initiatives</div>
              <div className="text-[10px] text-mute">Pro Plan</div>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 mx-auto rounded-md flex items-center justify-center text-[11px] font-semibold" style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>DD</div>
        )}
        <button onClick={() => setCollapsed(c => !c)} className="mt-3 w-full flex items-center justify-center gap-2 text-[11px] text-mute hover:text-1 py-1.5 rounded-md hover:bg-3">
          <Icon name={collapsed ? 'chevrons-right' : 'chevrons-left'} size={14} />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

interface NavbarProps { onNav: (k: string) => void }

function Navbar({ onNav }: NavbarProps) {
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { fields, devices, reports, alerts } = useStore();
  const router = useRouter();

  const [menu, setMenu] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Escape to close search
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const q = query.trim().toLowerCase();
  const showDropdown = searchOpen && q.length >= 2;

  const matchedFields = q.length >= 2 ? fields.filter(f =>
    f.name.toLowerCase().includes(q) || f.city.toLowerCase().includes(q) || f.country.toLowerCase().includes(q)
  ).slice(0, 4) : [];

  const matchedDevices = q.length >= 2 ? devices.filter(d =>
    d.id.toLowerCase().includes(q) || d.sku.toLowerCase().includes(q) || d.assignedField.toLowerCase().includes(q)
  ).slice(0, 3) : [];

  const matchedReports = q.length >= 2 ? reports.filter(r =>
    r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)
  ).slice(0, 3) : [];

  const matchedAlerts = q.length >= 2 ? alerts.filter(a =>
    a.title.toLowerCase().includes(q) || a.field.toLowerCase().includes(q)
  ).slice(0, 3) : [];

  const hasResults = matchedFields.length + matchedDevices.length + matchedReports.length + matchedAlerts.length > 0;

  const unresolvedAlerts = alerts.filter(a => !a.resolved);
  const recentAlerts = unresolvedAlerts.slice(0, 3);

  const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : 'U';
  const email = user?.email || '';

  async function handleLogout() {
    setMenu(false);
    await signOut(auth);
    showToast('info', 'Signed out', 'See you next time!');
    router.push('/login');
  }

  const sevColor = (sev: string) => sev === 'critical' ? 'var(--danger)' : sev === 'warning' ? 'var(--warn)' : '#60A5FA';

  return (
    <header className="flex items-center px-5 h-14 border-b b-border bg-1 relative z-20 shrink-0">
      <div className="flex items-center gap-3" style={{ width: 220 }}>
        <Logo size={22} />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xl mx-auto relative" ref={searchRef}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-0 border b-border">
          <Icon name="search" size={15} className="text-mute" />
          <input
            className="bg-transparent outline-none text-sm flex-1 text-1 placeholder:text-mute"
            placeholder="Search fields, devices, reports…"
            value={query}
            onChange={e => { setQuery(e.target.value); setSearchOpen(true); }}
            onFocus={() => setSearchOpen(true)}
          />
          {query ? (
            <button onClick={() => { setQuery(''); setSearchOpen(false); }} className="text-mute hover:text-1">
              <Icon name="x" size={13} />
            </button>
          ) : (
            <span className="mono text-[10px] text-mute border b-border px-1.5 py-0.5 rounded">⌘ K</span>
          )}
        </div>

        {showDropdown && (
          <div className="search-dropdown">
            {!hasResults ? (
              <div className="px-4 py-5 text-center text-sm text-mute">No results for "{query}"</div>
            ) : (
              <>
                {matchedFields.length > 0 && (
                  <div>
                    <div className="search-group-label">Fields</div>
                    {matchedFields.map(f => (
                      <button key={f.id} className="search-result-item" onClick={() => { onNav('fields'); setSearchOpen(false); setQuery(''); }}>
                        <Icon name="map-pin" size={13} style={{ color: 'var(--green-1)', flexShrink: 0 }} />
                        <div className="min-w-0">
                          <div className="text-[13px] text-1 truncate">{f.name}</div>
                          <div className="text-[11px] text-mute truncate">{f.city}, {f.country}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {matchedDevices.length > 0 && (
                  <div>
                    <div className="search-group-label">Devices</div>
                    {matchedDevices.map(d => (
                      <button key={d.id} className="search-result-item" onClick={() => { onNav('fleet'); setSearchOpen(false); setQuery(''); }}>
                        <Icon name="cpu" size={13} style={{ color: 'var(--text-mute)', flexShrink: 0 }} />
                        <div className="min-w-0">
                          <div className="text-[13px] text-1 truncate">{d.id} · {d.sku}</div>
                          <div className="text-[11px] text-mute truncate">{d.assignedField}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {matchedReports.length > 0 && (
                  <div>
                    <div className="search-group-label">Reports</div>
                    {matchedReports.map(r => (
                      <button key={r.id} className="search-result-item" onClick={() => { onNav('reports'); setSearchOpen(false); setQuery(''); }}>
                        <Icon name="file-text" size={13} style={{ color: 'var(--text-mute)', flexShrink: 0 }} />
                        <div className="min-w-0">
                          <div className="text-[13px] text-1 truncate">{r.name}</div>
                          <div className="text-[11px] text-mute truncate">{r.type}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {matchedAlerts.length > 0 && (
                  <div>
                    <div className="search-group-label">Alerts</div>
                    {matchedAlerts.map(a => (
                      <button key={a.id} className="search-result-item" onClick={() => { onNav('alerts'); setSearchOpen(false); setQuery(''); }}>
                        <Icon name="triangle-alert" size={13} style={{ color: sevColor(a.sev), flexShrink: 0 }} />
                        <div className="min-w-0">
                          <div className="text-[13px] text-1 truncate">{a.title}</div>
                          <div className="text-[11px] text-mute truncate">{a.field}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Bell */}
        <div className="relative" ref={bellRef}>
          <button className="relative p-2 rounded-lg hover:bg-3 text-2" onClick={() => setBellOpen(v => !v)}>
            <Icon name="bell" size={17} />
            {unresolvedAlerts.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center"
                    style={{ background: 'var(--green-1)', color: '#042510' }}>
                {unresolvedAlerts.length > 9 ? '9+' : unresolvedAlerts.length}
              </span>
            )}
          </button>
          {bellOpen && (
            <div className="absolute right-0 top-12 w-72 card-flat fade-in shadow-xl" style={{ zIndex: 50 }}>
              <div className="px-4 py-3 border-b b-border flex items-center justify-between">
                <span className="text-[13px] font-semibold text-1">Notifications</span>
                {unresolvedAlerts.length > 0 && (
                  <span className="pill pill-red text-[10px] px-1.5">{unresolvedAlerts.length} unread</span>
                )}
              </div>
              {recentAlerts.length === 0 ? (
                <div className="px-4 py-6 text-center">
                  <div className="text-mute text-sm">No new notifications</div>
                </div>
              ) : (
                <div>
                  {recentAlerts.map(a => (
                    <button key={a.id} className="w-full text-left px-4 py-3 hover:bg-3 border-b b-border last:border-0 flex items-start gap-3"
                            onClick={() => { onNav('alerts'); setBellOpen(false); }}>
                      <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: sevColor(a.sev) }} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12px] font-medium text-1 truncate">{a.title}</div>
                        <div className="text-[11px] text-mute truncate">{a.field} · {a.t}</div>
                      </div>
                    </button>
                  ))}
                  {unresolvedAlerts.length > 3 && (
                    <button className="w-full px-4 py-2.5 text-[12px] text-green-1 hover:bg-3 text-center"
                            onClick={() => { onNav('alerts'); setBellOpen(false); }}>
                      View all {unresolvedAlerts.length} alerts →
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <button className="p-2 rounded-lg hover:bg-3 text-2"><Icon name="circle-help" size={17} /></button>
        <button className="p-2 rounded-lg hover:bg-3 text-2" onClick={toggle}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
        </button>
        <div className="vdivider mx-2 h-6" />

        {/* User menu */}
        <div className="relative" ref={menuRef}>
          <button onClick={() => setMenu(v => !v)} className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold"
                 style={{ background: 'var(--green-3)', color: 'var(--green-1)' }}>{initials}</div>
            <Icon name="chevron-down" size={14} className="text-mute" />
          </button>
          {menu && (
            <div className="absolute right-0 top-12 w-56 card-flat p-1.5 fade-in shadow-xl" style={{ zIndex: 50 }}>
              <div className="px-3 py-2">
                <div className="text-sm font-semibold text-1">{email.split('@')[0]}</div>
                <div className="text-[11px] text-mute">{email}</div>
              </div>
              <div className="divider my-1" />
              <button onClick={() => { onNav('settings'); setMenu(false); }}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-3 flex items-center gap-2 text-1">
                <Icon name="user" size={14} />Profile
              </button>
              <button onClick={() => { onNav('settings'); setMenu(false); }}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-3 flex items-center gap-2 text-1">
                <Icon name="settings" size={14} />Settings
              </button>
              <div className="divider my-1" />
              <button onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-3 flex items-center gap-2"
                      style={{ color: 'var(--danger)' }}>
                <Icon name="log-out" size={14} />Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

interface DashboardShellProps { page: string; onNav: (k: string) => void; children: ReactNode }

export function DashboardShell({ page, onNav, children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <ThemeProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden">
        <Navbar onNav={onNav} />
        <div className="flex flex-1 min-h-0">
          <Sidebar current={page} onNav={onNav} collapsed={collapsed} setCollapsed={setCollapsed} />
          <main className="flex-1 scroll-y bg-0">
            <div className="px-7 py-6" style={{ maxWidth: 1440, margin: '0 auto' }}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
