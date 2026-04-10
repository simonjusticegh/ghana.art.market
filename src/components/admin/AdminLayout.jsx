import { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../../store/slices/userSlice';
import { supabase } from '../../lib/supabase';

const NAV = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
  { label: 'Site Settings', path: '/admin/settings', icon: '🎨' },
  {
    label: 'CRM', icon: '👥', children: [
      { label: 'Customers', path: '/admin/crm/customers' },
      { label: 'Feedback', path: '/admin/crm/feedback' },
    ]
  },
  {
    label: 'Finance', icon: '💰', children: [
      { label: 'Overview', path: '/admin/finance' },
      { label: 'Sales Report', path: '/admin/finance/sales' },
      { label: 'Invoices', path: '/admin/finance/invoices' },
    ]
  },
  {
    label: 'Orders', icon: '📦', children: [
      { label: 'All Orders', path: '/admin/orders' },
      { label: 'Delivery', path: '/admin/orders/delivery' },
      { label: 'Inventory', path: '/admin/orders/inventory' },
    ]
  },
  {
    label: 'Supply Chain', icon: '🔗', children: [
      { label: 'Suppliers', path: '/admin/supply/suppliers' },
      { label: 'Distribution', path: '/admin/supply/distribution' },
      { label: 'Partners', path: '/admin/supply/partners' },
    ]
  },
  { label: 'Products',   path: '/admin/products',   icon: '🏺' },
  { label: 'Categories', path: '/admin/categories', icon: '📂' },
  { label: 'Artisans',   path: '/admin/artisans',   icon: '🎨' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { userInfo } = useSelector(s => s.user);
  const [expanded, setExpanded] = useState({ CRM: true, Finance: true, Orders: true, 'Supply Chain': false });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    dispatch(userLogout());
    localStorage.removeItem('adminToken');
    navigate('/login');
  };
  const toggle = (label) => setExpanded(e => ({ ...e, [label]: !e[label] }));
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: 240, background: '#1a1a2e', color: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '22px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#FFD700' }}>Ghana Art Market</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Admin Console</div>
        </div>

        <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
          {NAV.map(item => item.children ? (
            <div key={item.label}>
              <button onClick={() => toggle(item.label)}
                style={{ width: '100%', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', padding: '9px 20px', textAlign: 'left', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{item.icon} {item.label}</span>
                <span style={{ fontSize: 10 }}>{expanded[item.label] ? '▼' : '▶'}</span>
              </button>
              {expanded[item.label] && item.children.map(child => (
                <Link key={child.path} to={child.path}
                  style={{ display: 'block', padding: '8px 20px 8px 36px', fontSize: 13, color: isActive(child.path) ? '#FFD700' : 'rgba(255,255,255,0.75)', textDecoration: 'none', background: isActive(child.path) ? 'rgba(255,215,0,0.08)' : 'none', borderLeft: isActive(child.path) ? '3px solid #FFD700' : '3px solid transparent', fontWeight: isActive(child.path) ? 700 : 400 }}>
                  {child.label}
                </Link>
              ))}
            </div>
          ) : (
            <Link key={item.path} to={item.path}
              style={{ display: 'block', padding: '10px 20px', fontSize: 13, color: isActive(item.path) ? '#FFD700' : 'rgba(255,255,255,0.75)', textDecoration: 'none', background: isActive(item.path) ? 'rgba(255,215,0,0.08)' : 'none', borderLeft: isActive(item.path) ? '3px solid #FFD700' : '3px solid transparent', fontWeight: isActive(item.path) ? 700 : 400 }}>
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ padding: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <Link to="/" style={{ display: 'block', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 12, textDecoration: 'none', marginBottom: 10 }}>← View Site</Link>
          <button onClick={handleLogout}
            style={{ width: '100%', background: 'rgba(220,53,69,0.15)', color: '#ff6b6b', border: '1px solid rgba(220,53,69,0.3)', padding: '9px', borderRadius: 6, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ flex: 1, background: '#f5f5f5', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ background: '#fff', padding: '14px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 13, color: '#888' }}>
            {location.pathname.split('/').filter(Boolean).map((seg, i, arr) => (
              <span key={i}>{seg.charAt(0).toUpperCase() + seg.slice(1)}{i < arr.length - 1 ? ' / ' : ''}</span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
              {(userInfo?.name || 'A').charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#333' }}>{userInfo?.name || 'Admin'}</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
