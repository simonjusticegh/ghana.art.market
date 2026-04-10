import { useSelector, useDispatch } from 'react-redux';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { userLogout } from '../../store/slices/userSlice';
import { supabase } from '../../lib/supabase';

const ALL_SECTIONS = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊', path: '/vendor/dashboard', always: true },
  { key: 'products',  label: 'My Products', icon: '🏺', path: '/vendor/products' },
  { key: 'orders',    label: 'My Orders',   icon: '📦', path: '/vendor/orders' },
  { key: 'earnings',  label: 'Earnings',    icon: '💰', path: '/vendor/earnings' },
  { key: 'profile',   label: 'My Profile',  icon: '👤', path: '/vendor/profile' },
];

export default function VendorLayout() {
  const { userInfo } = useSelector(s => s.user);
  const dispatch     = useDispatch();
  const navigate     = useNavigate();
  const location     = useLocation();

  const permissions = userInfo?.vendorPermissions || [];
  const allowed = ALL_SECTIONS.filter(s => s.always || permissions.includes(s.key));
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = async () => {
    await supabase.auth.signOut();
    dispatch(userLogout());
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ width: 230, background: '#1a2e1a', color: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '22px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#a08c5b', letterSpacing: '0.04em' }}>GHANA ART MARKET</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Vendor Portal</div>
        </div>

        {/* Vendor identity */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#a08c5b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, flexShrink: 0 }}>
            {(userInfo?.name || 'V').charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>{userInfo?.name}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>Verified Artisan</div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: '10px 0' }}>
          {allowed.map(item => (
            <Link key={item.path} to={item.path}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', fontSize: 13, color: isActive(item.path) ? '#a08c5b' : 'rgba(255,255,255,0.75)', textDecoration: 'none', background: isActive(item.path) ? 'rgba(160,140,91,0.1)' : 'none', borderLeft: isActive(item.path) ? '3px solid #a08c5b' : '3px solid transparent', fontWeight: isActive(item.path) ? 700 : 400 }}>
              <span>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ padding: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <Link to="/" style={{ display: 'block', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 12, textDecoration: 'none', marginBottom: 10 }}>← View Store</Link>
          <button onClick={handleLogout}
            style={{ width: '100%', background: 'rgba(220,53,69,0.15)', color: '#ff6b6b', border: '1px solid rgba(220,53,69,0.3)', padding: '9px', borderRadius: 6, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, background: '#f5f5f5', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar */}
        <div style={{ background: '#fff', padding: '14px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 13, color: '#888' }}>
            {location.pathname.split('/').filter(Boolean).map((seg, i, arr) => (
              <span key={i}>{seg.charAt(0).toUpperCase() + seg.slice(1)}{i < arr.length - 1 ? ' / ' : ''}</span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#e8f5e9', color: '#2e7d32', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, letterSpacing: '0.06em' }}>VENDOR</div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#333' }}>{userInfo?.name}</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
