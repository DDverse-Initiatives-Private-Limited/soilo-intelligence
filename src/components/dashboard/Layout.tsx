'use client';

import { ReactNode } from 'react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { NAV } from '@/lib/data';
import { Icon, Logo, ThemeProvider, useTheme } from './ui';
import { useStore, useToast } from '@/lib/store';

interface SidebarProps { current: string; onNav: (k: string) => void }

function Sidebar({ current, onNav }: SidebarProps) {
  const { theme, toggle } = useTheme();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { alerts } = useStore();
  const router = useRouter();

  const unresolvedCount = alerts.filter((a: { resolved: boolean }) => !a.resolved).length;
  const email = user?.email || '';

  async function handleLogout() {
    await signOut(auth);
    showToast('info', 'Signed out', 'See you next time!');
    router.push('/login');
  }

  return (
    <aside style={{
      width: 220,
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--sidebar)',
      borderRight: '1px solid var(--border)',
      flexShrink: 0,
      zIndex: 20,
    }}>
      {/* Top: Logo section */}
      <div style={{ padding: '20px 16px 16px' }}>
        <div style={{
          background: '#fff',
          borderRadius: 11,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Logo size={20} />
        </div>
        <div style={{
          fontSize: 10,
          textTransform: 'uppercase',
          color: 'var(--text-dim)',
          textAlign: 'center',
          letterSpacing: '0.04em',
          marginTop: 8,
        }}>
          Intelligence Platform
        </div>
      </div>

      {/* Middle: Nav */}
      <nav style={{
        flex: 1,
        overflowY: 'auto',
        padding: '6px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}>
        {NAV.map(item => {
          const isActive = current === item.key;
          const badgeCount = item.badge === 'alerts' ? unresolvedCount : 0;
          return (
            <button
              key={item.key}
              onClick={() => onNav(item.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--a5)' : 'var(--text-dim)',
                background: isActive ? 'rgba(82,183,136,0.13)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                transition: 'all .15s',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--card-hover)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-dim)';
                }
              }}
            >
              <Icon name={item.icon} size={16} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {badgeCount > 0 && (
                <span style={{
                  background: 'var(--error)',
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: 999,
                  lineHeight: '16px',
                }}>
                  {badgeCount > 9 ? '9+' : badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div style={{
        padding: 12,
        borderTop: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}>
        {/* Customer workspace card */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 11,
          padding: 10,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 11,
            background: 'var(--a1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--a5)',
          }}>
            DD
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              DDverse Initiatives
            </div>
            <div style={{ fontSize: 10, textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
              Customer Workspace
            </div>
          </div>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            padding: '9px 12px',
            borderRadius: 9,
            color: 'var(--text-muted)',
            fontSize: 12.5,
            border: '1px solid var(--border-light)',
            background: 'none',
            cursor: 'pointer',
            transition: 'all .15s',
          }}
        >
          <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={14} />
          <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            padding: '7px 12px',
            borderRadius: 9,
            color: 'var(--text-dim)',
            fontSize: 12,
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            transition: 'all .15s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--error)';
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--card-hover)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-dim)';
            (e.currentTarget as HTMLButtonElement).style.background = 'none';
          }}
        >
          <Icon name="log-out" size={13} />
          <span style={{ flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {email || 'Logout'}
          </span>
        </button>
      </div>
    </aside>
  );
}

interface DashboardShellProps { page: string; onNav: (k: string) => void; children: ReactNode }

export function DashboardShell({ page, onNav, children }: DashboardShellProps) {
  return (
    <ThemeProvider>
      <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
        <Sidebar current={page} onNav={onNav} />
        <main style={{ flex: 1, overflowY: 'auto', height: '100vh', marginLeft: 220 }}>
          <div style={{ padding: '26px 30px', maxWidth: 1320, margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}
