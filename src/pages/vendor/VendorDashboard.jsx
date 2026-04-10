import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { supabase } from '../../lib/supabase';

export default function VendorDashboard() {
  const { userInfo } = useSelector(s => s.user);
  const permissions  = userInfo?.vendorPermissions || [];
  const [stats, setStats]     = useState({ products: 0, orders: 0, earnings: 0, pending: 0 });
  const [recent, setRecent]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const artisanId = userInfo?.artisanId;
      if (!artisanId) { setLoading(false); return; }

      const [{ data: products }, { data: orderItems }] = await Promise.all([
        supabase.from('products').select('id, status').eq('artisan_id', artisanId),
        supabase.from('order_items').select('quantity, price, orders(status, created_at)').eq('artisan_id', artisanId),
      ]);

      const items = orderItems || [];
      const totalRevenue  = items.reduce((a, i) => a + (i.quantity * i.price), 0);
      const pendingOrders = items.filter(i => i.orders?.status === 'pending').length;
      const recentOrders  = items.slice(0, 5).map((i, idx) => ({
        id: idx + 1,
        status: i.orders?.status || 'unknown',
        amount: i.quantity * i.price,
        date: i.orders?.created_at,
      }));

      setStats({
        products: (products || []).length,
        orders: items.length,
        earnings: Math.round(totalRevenue * 0.8),
        pending: pendingOrders,
      });
      setRecent(recentOrders);
      setLoading(false);
    };
    load();
  }, [userInfo]);

  const kpis = [
    permissions.includes('products') && { label: 'My Products',   value: stats.products,             color: '#2b4a2b', link: '/vendor/products' },
    permissions.includes('orders')   && { label: 'Total Orders',  value: stats.orders,               color: '#3498db', link: '/vendor/orders' },
    permissions.includes('orders')   && { label: 'Pending Orders',value: stats.pending,              color: '#e67e22', link: '/vendor/orders' },
    permissions.includes('earnings') && { label: 'My Earnings',   value: `$${stats.earnings.toLocaleString()}`, color: '#27ae60', link: '/vendor/earnings' },
  ].filter(Boolean);

  const statusStyle = { pending: { bg: '#fff3e0', color: '#e65100' }, processing: { bg: '#e3f2fd', color: '#1565c0' }, delivered: { bg: '#e8f5e9', color: '#2e7d32' }, cancelled: { bg: '#fce4ec', color: '#c62828' } };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1a1a2e' }}>Welcome back, {userInfo?.name?.split(' ')[0]} 👋</h2>
        <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>Here's an overview of your store activity.</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${kpis.length || 1}, 1fr)`, gap: 14, marginBottom: 28 }}>
        {loading ? [1,2,3,4].map(i => (
          <div key={i} style={{ background: '#fff', borderRadius: 8, padding: '20px', borderLeft: '4px solid #eee', height: 80 }} />
        )) : kpis.map(k => (
          <Link key={k.label} to={k.link} style={{ textDecoration: 'none', background: '#fff', borderRadius: 8, padding: '18px 20px', borderLeft: `4px solid ${k.color}`, display: 'block' }}>
            <p style={{ fontSize: 26, fontWeight: 700, color: k.color }}>{k.value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{k.label}</p>
          </Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent orders */}
        {permissions.includes('orders') && (
          <div style={{ background: '#fff', borderRadius: 10, padding: 24, border: '1px solid #eee' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>Recent Orders</h3>
              <Link to="/vendor/orders" style={{ fontSize: 12, color: '#a08c5b', fontWeight: 600, textDecoration: 'none' }}>View all →</Link>
            </div>
            {loading ? <p style={{ color: '#aaa', fontSize: 13 }}>Loading…</p> : recent.length === 0 ? (
              <p style={{ color: '#aaa', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>No orders yet</p>
            ) : recent.map((o, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < recent.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>Order #{o.id}</p>
                  <p style={{ fontSize: 11, color: '#aaa' }}>{o.date ? new Date(o.date).toLocaleDateString() : '—'}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${o.amount.toFixed(2)}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[o.status]?.bg || '#f5f5f5', color: statusStyle[o.status]?.color || '#888', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick actions */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24, border: '1px solid #eee' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {permissions.includes('products') && (
              <Link to="/vendor/products" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: '#f0f4f0', borderRadius: 8, textDecoration: 'none', color: '#1a1a2e' }}>
                <span style={{ fontSize: 20 }}>🏺</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 700 }}>Add New Product</p>
                  <p style={{ fontSize: 12, color: '#888' }}>List a new item in the marketplace</p>
                </div>
              </Link>
            )}
            {permissions.includes('profile') && (
              <Link to="/vendor/profile" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: '#f9f7f4', borderRadius: 8, textDecoration: 'none', color: '#1a1a2e' }}>
                <span style={{ fontSize: 20 }}>👤</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 700 }}>Edit My Profile</p>
                  <p style={{ fontSize: 12, color: '#888' }}>Update your bio, photos, and links</p>
                </div>
              </Link>
            )}
            {permissions.includes('earnings') && (
              <Link to="/vendor/earnings" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: '#fffde7', borderRadius: 8, textDecoration: 'none', color: '#1a1a2e' }}>
                <span style={{ fontSize: 20 }}>💰</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 700 }}>View Earnings</p>
                  <p style={{ fontSize: 12, color: '#888' }}>Check your payout history</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
