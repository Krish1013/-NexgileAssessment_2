import { useEffect } from 'react';
import { X } from 'lucide-react';
import { getStatusColor } from '../utils/helpers';

/* ── Modal ────────────────────────────────────────── */
export default function Modal({ isOpen, onClose, title, children, size = 'md', footer }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const maxWidths = { sm: 480, md: 560, lg: 720, xl: 900, full: 1100 };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      {/* Backdrop */}
      <div
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className="animate-fade-in"
        style={{
          position: 'relative',
          background: 'var(--bg-surface)',
          borderRadius: 16,
          boxShadow: '0 24px 80px rgba(0,0,0,0.25)',
          border: '1px solid var(--border-base)',
          width: '100%',
          maxWidth: maxWidths[size] || 560,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          borderBottom: '1px solid var(--border-base)',
          flexShrink: 0,
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>{title}</h2>
          <button
            onClick={onClose}
            className="btn-icon"
            style={{ marginRight: -4 }}
          >
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1 }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 10,
            padding: '16px 24px',
            borderTop: '1px solid var(--border-base)',
            flexShrink: 0,
          }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Status Badge ─────────────────────────────────── */
export function StatusBadge({ status }) {
  const color = getStatusColor(status);
  return (
    <span className={`badge ${color}`}>
      {status}
    </span>
  );
}

/* ── KPI Card ─────────────────────────────────────── */
export function KPICard({ title, value, change, icon: Icon, color = 'blue', prefix = '', suffix = '' }) {
  const configs = {
    blue:   { bg: 'rgba(59,130,246,0.1)',  icon: '#3b82f6',  gradient: 'linear-gradient(135deg,#3b82f6,#6366f1)' },
    green:  { bg: 'rgba(34,197,94,0.1)',   icon: '#22c55e',  gradient: 'linear-gradient(135deg,#22c55e,#16a34a)' },
    purple: { bg: 'rgba(139,92,246,0.1)',  icon: '#8b5cf6',  gradient: 'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
    amber:  { bg: 'rgba(245,158,11,0.1)',  icon: '#f59e0b',  gradient: 'linear-gradient(135deg,#f59e0b,#d97706)' },
    cyan:   { bg: 'rgba(6,182,212,0.1)',   icon: '#06b6d4',  gradient: 'linear-gradient(135deg,#06b6d4,#0891b2)' },
    red:    { bg: 'rgba(239,68,68,0.1)',   icon: '#ef4444',  gradient: 'linear-gradient(135deg,#ef4444,#dc2626)' },
  };
  const cfg = configs[color] || configs.blue;

  return (
    <div
      className="card"
      style={{ cursor: 'default' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500, marginBottom: 8 }}>
            {title}
          </p>
          <p style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            {prefix}{value}{suffix}
          </p>
          {change !== undefined && (
            <p style={{
              fontSize: 11,
              marginTop: 8,
              fontWeight: 500,
              color: change >= 0 ? '#22c55e' : '#ef4444',
            }}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% vs last period
            </p>
          )}
        </div>
        {Icon && (
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: cfg.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'transform 0.2s ease',
          }}>
            <Icon style={{ width: 20, height: 20, color: cfg.icon }} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Tabs ─────────────────────────────────────────── */
export function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div style={{
      display: 'flex',
      gap: 4,
      background: 'var(--bg-elevated)',
      borderRadius: 10,
      padding: 4,
      border: '1px solid var(--border-base)',
    }}>
      {tabs.map(tab => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              padding: '6px 14px',
              borderRadius: 7,
              fontSize: 13,
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer',
              background: active ? 'var(--bg-surface)' : 'transparent',
              color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
              boxShadow: active ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span style={{
                marginLeft: 6,
                padding: '1px 6px',
                borderRadius: 999,
                fontSize: 10,
                fontWeight: 600,
                background: active ? 'rgba(59,130,246,0.12)' : 'var(--border-base)',
                color: active ? '#3b82f6' : 'var(--text-secondary)',
              }}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Skeleton ─────────────────────────────────────── */
export function Skeleton({ className = '', rows = 1 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={`skeleton ${className}`} style={{ height: 16, borderRadius: 6 }} />
      ))}
    </div>
  );
}

/* ── Empty State ──────────────────────────────────── */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '64px 24px',
      textAlign: 'center',
    }}>
      {Icon && <Icon style={{ width: 56, height: 56, color: 'var(--border-base)', marginBottom: 16 }} />}
      <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>{title}</h3>
      {description && (
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20, maxWidth: 400 }}>{description}</p>
      )}
      {action}
    </div>
  );
}

/* ── Page Header ──────────────────────────────────── */
export function PageHeader({ title, subtitle, actions }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginBottom: 24,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="page-title">{title}</h1>
          {subtitle && (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{subtitle}</p>
          )}
        </div>
        {actions && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
