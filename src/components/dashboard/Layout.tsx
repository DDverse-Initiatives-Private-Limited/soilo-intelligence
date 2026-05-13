'use client';

import { useState, ReactNode } from 'react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { NAV } from '@/lib/data';
import { Icon, Logo, ThemeProvider, useTheme } from './ui';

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

function Navbar() {
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [menu, setMenu] = useState(false);

  async function handleLogout() {
    await signOut(auth);
    router.push('/login');
  }

  const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : 'U';
  const email = user?.email || '';

  return (
    <header className="flex items-center px-5 h-14 border-b b-border bg-1 relative z-20 shrink-0">
      <div className="flex items-center gap-3" style={{ width: 220 }}>
        <Logo size={22} />
      </div>
      <div className="flex-1 max-w-xl mx-auto">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-0 border b-border">
          <Icon name="search" size={15} className="text-mute" />
          <input className="bg-transparent outline-none text-sm flex-1 text-1 placeholder:text-mute"
                 placeholder="Search fields, farms, reports…" />
          <span className="mono text-[10px] text-mute border b-border px-1.5 py-0.5 rounded">⌘ K</span>
        </div>
      </div>
      <div className="flex items-center gap-1 ml-auto">
        <button className="relative p-2 rounded-lg hover:bg-3 text-2">
          <Icon name="bell" size={17} />
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center"
                style={{ background: 'var(--green-1)', color: '#042510' }}>3</span>
        </button>
        <button className="p-2 rounded-lg hover:bg-3 text-2"><Icon name="circle-help" size={17} /></button>
        <button className="p-2 rounded-lg hover:bg-3 text-2" onClick={toggle}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
        </button>
        <div className="vdivider mx-2 h-6" />
        <div className="relative">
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
        <Navbar />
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
