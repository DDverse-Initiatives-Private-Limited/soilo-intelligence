'use client';

import { useToast } from '@/lib/store';
import { Icon } from './ui';

const TYPE_CONFIG = {
  success: { color: '#4ADE80', icon: 'check-circle-2',  label: 'Success' },
  error:   { color: '#EF4444', icon: 'x-circle',         label: 'Error'   },
  warning: { color: '#EAB308', icon: 'triangle-alert',   label: 'Warning' },
  info:    { color: '#60A5FA', icon: 'info',             label: 'Info'    },
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      display: 'flex', flexDirection: 'column', gap: 10, zIndex: 9999,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => {
        const cfg = TYPE_CONFIG[t.type];
        return (
          <div key={t.id} className="toast-slide"
               style={{
                 display: 'flex', alignItems: 'flex-start', gap: 12,
                 background: 'var(--bg-2)', border: '1px solid var(--border)',
                 borderRadius: 12, padding: '12px 16px',
                 minWidth: 300, maxWidth: 380,
                 boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
                 borderLeft: `4px solid ${cfg.color}`,
                 pointerEvents: 'auto',
               }}>
            <span style={{ color: cfg.color, marginTop: 1, flexShrink: 0 }}>
              <Icon name={cfg.icon} size={17} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)', marginBottom: t.description ? 2 : 0 }}>{t.title}</div>
              {t.description && <div style={{ fontSize: 12, color: 'var(--text-mute)', lineHeight: 1.4 }}>{t.description}</div>}
            </div>
            <button onClick={() => removeToast(t.id)}
                    style={{ color: 'var(--text-mute)', padding: 2, cursor: 'pointer', background: 'none', border: 'none', flexShrink: 0 }}>
              <Icon name="x" size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
