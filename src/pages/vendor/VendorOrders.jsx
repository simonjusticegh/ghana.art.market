import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { supabase } from '../../lib/supabase';

const STATUS_STYLE = {
  pending:    { bg: '#fff3e0', color: '#e65100' },
  processing: { bg: '#e3f2fd', color: '#1565c0' },
  shipped:    { bg: '#f3e5f5', color: '#6a1b9a' },
  delivered:  { bg: '#e8f5e9', color: '#2e7d32' },
  cancelled:  { bg: '#fce4ec', color: '#c62828' },
};

export default function VendorOrders() {
  const { userInfo }  = useSelector(s => s.user);
  const artisanId     = userInfo?.artisanId;
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    const load = async () => {
      if (!artisanId) { setLoading(false); return; }
      const { data } = await supabase
        .from('order_items')
        .select('id, quantity, price, orders(id, status, created_at, shipping_address, customers(name, email))')
        .eq('artisan_id', artisanId)
        .order('id', { ascending: false });
      setOrders(data || []);
      setLoading(false);
    };
    load();
  }, [artisanId]);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.orders?.status === filter);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>My Orders</h2>
        <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>Orders containing your products</p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Orders',  value: orders.length,                                        color: '#3498db' },
          { label: 'Pending',       value: orders.filter(o => o.orders?.status === 'pending').length,   color: '#e67e22' },
          { label: 'Delivered',     value: orders.filter(o => o.orders?.status === 'delivered').length, color: '#27ae60' },
          { label: 'Total Revenue', value: `$${orders.reduce((a, o) => a + o.quantity * o.price, 0).toFixed(2)}`, color: '#2b4a2b' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 18px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{loading ? '…' : value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '6px 14px', border: filter === f ? '2px solid #1a2e1a' : '1px solid #ddd', borderRadius: 20, background: filter === f ? '#1a2e1a' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: 12, fontWeight: filter === f ? 700 : 400, cursor: 'pointer', textTransform: 'capitalize' }}>
            {f}
          </button>
        ))}
      </div>

      {loading ? <p style={{ color: '#aaa', padding: 20 }}>Loading…</p> : filtered.length === 0 ? (
        <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: '48px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: 32, marginBottom: 12 }}>📦</p>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#555' }}>No orders yet</p>
          <p style={{ fontSize: 13, color: '#888', marginTop: 6 }}>Orders will appear here once customers purchase your products.</p>
        </div>
      ) : (
        <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#1a2e1a', color: '#fff' }}>
              <tr>{['Order ID', 'Customer', 'Qty', 'Item Total', 'Your Payout (80%)', 'Date', 'Status'].map(h => (
                <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => {
                const total   = item.quantity * item.price;
                const payout  = Math.round(total * 0.8 * 100) / 100;
                const order   = item.orders || {};
                const customer = order.customers || {};
                return (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: '#1a1a2e' }}>#{order.id?.slice(0, 8) || '—'}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{customer.name || '—'}</p>
                      <p style={{ fontSize: 11, color: '#aaa' }}>{customer.email || ''}</p>
                    </td>
                    <td style={{ padding: '12px 14px', fontSize: 13 }}>{item.quantity}</td>
                    <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#333' }}>${total.toFixed(2)}</td>
                    <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${payout.toFixed(2)}</td>
                    <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{order.created_at ? new Date(order.created_at).toLocaleDateString() : '—'}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, background: STATUS_STYLE[order.status]?.bg || '#f5f5f5', color: STATUS_STYLE[order.status]?.color || '#888', padding: '2px 8px', borderRadius: 20, textTransform: 'capitalize' }}>
                        {order.status || '—'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
