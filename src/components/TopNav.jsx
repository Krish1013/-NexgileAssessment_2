import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import {
  Bell, Search, Moon, Sun, X, Menu,
  UserPlus, FileText, Wrench, Truck, CheckCircle, AlertTriangle,
} from 'lucide-react';

const iconMap = {
  'user-plus': UserPlus,
  'file-text': FileText,
  'wrench': Wrench,
  'truck': Truck,
  'check-circle': CheckCircle,
  'alert-triangle': AlertTriangle,
};

export default function TopNav({ onMobileMenuToggle }) {
  const { currentUser } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleNotificationClick = (notif) => {
    markAsRead(notif.id);
    if (notif.link) navigate(notif.link);
    setShowNotifications(false);
  };

  const typeColors = {
    lead:      { bg: 'rgba(99,102,241,0.12)', color: '#818cf8' },
    deal:      { bg: 'rgba(139,92,246,0.12)', color: '#a78bfa' },
    service:   { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24' },
    inventory: { bg: 'rgba(16,185,129,0.12)', color: '#34d399' },
    parts:     { bg: 'rgba(239,68,68,0.12)',  color: '#f87171' },
  };

  const initials = currentUser?.name
    ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '';

  return (
    <header className="topnav">
      {/* Left: mobile menu + search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Mobile menu toggle */}
        <button
          onClick={onMobileMenuToggle}
          className="btn-icon lg:hidden"
          style={{ marginLeft: -4 }}
        >
          <Menu style={{ width: 20, height: 20 }} />
        </button>

        {/* Search bar */}
        <div
          style={{
            display: showMobileSearch ? 'flex' : undefined,
            alignItems: 'center',
            gap: 8,
            background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
            borderRadius: 10,
            padding: '7px 12px',
            width: 280,
            border: '1px solid transparent',
            transition: 'all 0.2s ease',
          }}
          className="hidden sm:flex"
          onFocus={e => {
            e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)';
            e.currentTarget.style.background = darkMode ? '#1e293b' : '#ffffff';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.08)';
          }}
          onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.background = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
              e.currentTarget.style.boxShadow = 'none';
            }
          }}
        >
          <Search style={{ width: 15, height: 15, color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: 13,
              color: 'var(--text-primary)',
              width: '100%',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', display: 'flex' }}
            >
              <X style={{ width: 14, height: 14 }} />
            </button>
          )}
        </div>

        {/* Mobile search icon */}
        <button
          onClick={() => setShowMobileSearch(s => !s)}
          className="btn-icon sm:hidden"
        >
          <Search style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {/* Right: actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="btn-icon"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{ color: 'var(--text-secondary)' }}
        >
          {darkMode
            ? <Sun  style={{ width: 18, height: 18 }} />
            : <Moon style={{ width: 18, height: 18 }} />
          }
        </button>

        {/* Notification bell */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            onClick={() => setShowNotifications(v => !v)}
            className="btn-icon"
            style={{ color: 'var(--text-secondary)', position: 'relative' }}
          >
            <Bell style={{ width: 18, height: 18 }} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: 5,
                right: 5,
                width: 16,
                height: 16,
                background: '#ef4444',
                color: '#fff',
                fontSize: 9,
                fontWeight: 700,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid var(--bg-surface)`,
              }}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="animate-fade-in-scale"
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 8px)',
                width: 340,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-base)',
                borderRadius: 16,
                boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
                overflow: 'hidden',
                zIndex: 100,
              }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-base)',
              }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    style={{ fontSize: 11, color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {/* List */}
              <div style={{ maxHeight: 360, overflowY: 'auto' }}>
                {notifications.slice(0, 6).map(notif => {
                  const Icon = iconMap[notif.icon] || Bell;
                  const tc = typeColors[notif.type] || { bg: 'rgba(100,116,139,0.1)', color: '#94a3b8' };
                  return (
                    <button
                      key={notif.id}
                      onClick={() => handleNotificationClick(notif)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        padding: '12px 16px',
                        background: notif.read ? 'transparent' : 'rgba(59,130,246,0.04)',
                        border: 'none',
                        borderBottom: '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background 0.1s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.02)'}
                      onMouseLeave={e => e.currentTarget.style.background = notif.read ? 'transparent' : 'rgba(59,130,246,0.04)'}
                    >
                      <div style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        background: tc.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}>
                        <Icon style={{ width: 15, height: 15, color: tc.color }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: notif.read ? 400 : 600, lineHeight: 1.4 }}>
                          {notif.title}
                        </p>
                        <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {notif.message}
                        </p>
                        <p style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 4 }}>
                          {notif.time}
                        </p>
                      </div>
                      {!notif.read && (
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', flexShrink: 0, marginTop: 6 }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Divider + User */}
        {currentUser && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginLeft: 8,
              paddingLeft: 12,
              borderLeft: '1px solid var(--border-base)',
            }}
            className="hidden sm:flex"
          >
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 11,
              fontWeight: 700,
              flexShrink: 0,
            }}>
              {initials}
            </div>
            <div className="hidden md:block">
              <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                {currentUser.name}
              </p>
              <p style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
                {currentUser.role}
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
