import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, artisans: 0, customers: 0, revenue: 0, pending: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [pendingArtisans, setPendingArtisans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [p, o, a, c, rev, pending, arts] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('id', { count: 'exact', head: true }),
        supabase.from('artisans').select('id', { count: 'exact', head: true }).eq('status','active'),
        supabase.from('customers').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('total'),
        supabase.from('artisans').select('id', { count: 'exact', head: true }).eq('status','pending'),
        supabase.from('artisans').select('*').eq('status','pending').limit(4),
      ]);
      const revenue = (rev.data || []).reduce((s, r) => s + Number(r.total), 0);
      setStats({ products: p.count || 0, orders: o.count || 0, artisans: a.count || 0, customers: c.count || 0, revenue, pending: pending.count || 0 });
      setPendingArtisans(arts.data || []);

      const { data: ord } = await supabase.from('orders').select('*, customers(name,email)').order('created_at', { ascending: false }).limit(5);
      setRecentOrders(ord || []);
      setLoading(false);
    };
    load();
  }, []);

  const statusColor = { confirmed: '#1565c0', processing: '#e65100', shipped: '#4527a0', out_for_delivery: '#00695c', delivered: '#27ae60', cancelled: '#c62828' };

  const approveArtisan = async (id) => {
    await supabase.from('artisans').update({ status: 'active' }).eq('id', id);
    setPendingArtisans(p => p.filter(a => a.id !== id));
    setStats(s => ({ ...s, artisans: s.artisans + 1, pending: s.pending - 1 }));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Dashboard Overview</h2>
        <span style={{ fontSize: 12, color: '#aaa' }}>Live data from Supabase</span>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 28 }}>
        {[
          { label: 'Products', value: stats.products, color: '#3498db', icon: '🏺', to: '/admin/products' },
          { label: 'Orders', value: stats.orders, color: '#9b59b6', icon: '📦', to: '/admin/orders' },
          { label: 'Artisans', value: stats.artisans, color: '#27ae60', icon: '🎨', to: '/admin/artisans' },
          { label: 'Customers', value: stats.customers, color: '#f39c12', icon: '👥', to: '/admin/crm/customers' },
          { label: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, color: '#2b4a2b', icon: '💰', to: '/admin/finance' },
          { label: 'Pending Artisans', value: stats.pending, color: '#e74c3c', icon: '⏳', to: '/admin/artisans' },
        ].map(({ label, value, color, icon, to }) => (
          <Link key={label} to={to} style={{ textDecoration: 'none' }}>
            <div style={{ background: '#fff', borderRadius: 8, padding: '16px 14px', borderLeft: `4px solid ${color}`, cursor: 'pointer' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>
              <p style={{ fontSize: 20, fontWeight: 700, color }}>{loading ? '…' : value}</p>
              <p style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Recent Orders */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Recent Orders</h3>
            <Link to="/admin/orders" style={{ fontSize: 12, color: '#FFD700', fontWeight: 700, textDecoration: 'none' }}>View all →</Link>
          </div>
          {loading ? <p style={{ color: '#aaa', fontSize: 13 }}>Loading…</p> : recentOrders.length === 0 ? (
            <p style={{ color: '#aaa', fontSize: 13, padding: '20px 0', textAlign: 'center' }}>No orders yet. Orders appear here once customers purchase.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                {['Order','Customer','Total','Status'].map(h => <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase' }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <td style={{ padding: '10px', fontSize: 12, fontWeight: 600 }}>{o.order_number}</td>
                    <td style={{ padding: '10px', fontSize: 12 }}>{o.customers?.name || '—'}</td>
                    <td style={{ padding: '10px', fontSize: 12, fontWeight: 700, color: '#27ae60' }}>${Number(o.total).toFixed(2)}</td>
                    <td style={{ padding: '10px' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, background: (statusColor[o.status] || '#aaa') + '22', color: statusColor[o.status] || '#aaa', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>
                        {o.status?.replace(/_/g, ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pending Artisan Applications */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Artisan Applications</h3>
            <Link to="/admin/artisans" style={{ fontSize: 12, color: '#FFD700', fontWeight: 700, textDecoration: 'none' }}>View all →</Link>
          </div>
          {pendingArtisans.length === 0 ? (
            <p style={{ color: '#aaa', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>No pending applications.</p>
          ) : pendingArtisans.map(a => (
            <div key={a.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f5f5f5' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{a.name?.charAt(0)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</p>
                <p style={{ fontSize: 11, color: '#999' }}>{a.region}</p>
              </div>
              <button onClick={() => approveArtisan(a.id)} style={{ background: '#27ae60', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>Approve</button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 20 }}>
        {[
          { label: 'Add Product', to: '/admin/products/new', icon: '➕', color: '#2b4a2b' },
          { label: 'View Finance', to: '/admin/finance', icon: '💰', color: '#9b59b6' },
          { label: 'Manage Inventory', to: '/admin/orders/inventory', icon: '📦', color: '#e67e22' },
          { label: 'View Feedback', to: '/admin/crm/feedback', icon: '⭐', color: '#f39c12' },
        ].map(q => (
          <Link key={q.label} to={q.to} style={{ textDecoration: 'none' }}>
            <div style={{ background: q.color, borderRadius: 8, padding: '16px', textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{q.icon}</div>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{q.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
