import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rolePermissions } from '../utils/helpers';
import {
  LayoutDashboard, Car, Users, TrendingUp, FileText,
  Banknote, Wrench, BarChart3, ChevronLeft, ChevronRight,
  LogOut, Sparkles,
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard',    icon: LayoutDashboard, key: 'dashboard' },
  { path: '/inventory', label: 'Inventory',    icon: Car,             key: 'inventory' },
  { path: '/sales',     label: 'Sales & Leads', icon: TrendingUp,     key: 'sales' },
  { path: '/deals',     label: 'Deals',         icon: FileText,       key: 'deals' },
  { path: '/finance',   label: 'F&I',           icon: Banknote,       key: 'finance' },
  { path: '/service',   label: 'Service',       icon: Wrench,         key: 'service' },
  { path: '/customers', label: 'Customers',     icon: Users,          key: 'customers' },
  { path: '/analytics', label: 'Analytics',     icon: BarChart3,      key: 'analytics' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const permissions = rolePermissions[currentUser?.role] || rolePermissions['Admin'];
  const filteredNav = navItems.filter(item => permissions.pages.includes(item.key));

  const initials = currentUser?.name
    ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '??';

  return (
    <aside
      className={`sidebar ${collapsed ? 'sidebar-collapsed' : 'sidebar-expanded'}`}
    >
      {/* Logo */}
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: collapsed ? '0 16px' : '0 20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          flexShrink: 0,
          justifyContent: collapsed ? 'center' : 'flex-start',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <div
            className="gradient-primary"
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(59,130,246,0.35)',
            }}
          >
            <Sparkles style={{ width: 16, height: 16, color: '#fff' }} />
          </div>
          {!collapsed && (
            <div className="animate-fade-in" style={{ overflow: 'hidden' }}>
              <h1 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em', lineHeight: 1 }}>
                AutoDMS
              </h1>
              <p style={{ color: '#475569', fontSize: 10, marginTop: 3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Dealer Portal
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto', overflowX: 'hidden' }}>
        {!collapsed && (
          <p style={{ color: '#475569', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 10px 8px' }}>
            Menu
          </p>
        )}
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filteredNav.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: collapsed ? 0 : 10,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    padding: collapsed ? '9px' : '9px 12px',
                    borderRadius: 8,
                    transition: 'all 0.15s ease',
                    color: isActive ? '#60a5fa' : '#94a3b8',
                    background: isActive ? 'rgba(59,130,246,0.12)' : 'transparent',
                    textDecoration: 'none',
                    position: 'relative',
                    fontSize: 13,
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.color = '#e2e8f0';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#94a3b8';
                    }
                  }}
                >
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 3,
                      height: 20,
                      borderRadius: '0 3px 3px 0',
                      background: '#3b82f6',
                    }} />
                  )}
                  <Icon style={{ width: 18, height: 18, flexShrink: 0 }} />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User section */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '12px 8px', flexShrink: 0 }}>
        {!collapsed && currentUser && (
          <div
            className="animate-fade-in"
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 10px 10px', overflow: 'hidden' }}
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
              ring: '2px solid rgba(255,255,255,0.1)',
            }}>
              {initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {currentUser.name}
              </p>
              <p style={{ color: '#475569', fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {currentUser.role}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          title="Logout"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 8,
            width: '100%',
            padding: collapsed ? '9px' : '9px 12px',
            borderRadius: 8,
            background: 'transparent',
            border: 'none',
            color: '#64748b',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
            e.currentTarget.style.color = '#f87171';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#64748b';
          }}
        >
          <LogOut style={{ width: 16, height: 16, flexShrink: 0 }} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Collapse toggle button */}
      <button
        onClick={() => setCollapsed(prev => !prev)}
        style={{
          position: 'absolute',
          right: -12,
          top: 80,
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: '#1e293b',
          border: '1px solid #334155',
          color: '#94a3b8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 50,
          transition: 'all 0.15s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#334155';
          e.currentTarget.style.color = '#f1f5f9';
          e.currentTarget.style.borderColor = '#475569';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = '#1e293b';
          e.currentTarget.style.color = '#94a3b8';
          e.currentTarget.style.borderColor = '#334155';
        }}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed
          ? <ChevronRight style={{ width: 12, height: 12 }} />
          : <ChevronLeft  style={{ width: 12, height: 12 }} />
        }
      </button>
    </aside>
  );
}
