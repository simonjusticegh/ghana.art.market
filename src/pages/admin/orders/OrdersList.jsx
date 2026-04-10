import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../../lib/supabase';

const statusStyle = {
  confirmed:        { bg: '#e3f2fd', color: '#1565c0' },
  processing:       { bg: '#fff3e0', color: '#e65100' },
  shipped:          { bg: '#ede7f6', color: '#4527a0' },
  out_for_delivery: { bg: '#e0f7fa', color: '#00695c' },
  delivered:        { bg: '#e8f5e9', color: '#2e7d32' },
  cancelled:        { bg: '#fdecea', color: '#c62828' },
};

const STATUS_LABELS = {
  confirmed: 'Confirmed', processing: 'Processing', shipped: 'Shipped',
  out_for_delivery: 'Out for Delivery', delivered: 'Delivered', cancelled: 'Cancelled',
};

export default function OrdersList() {
  const [orders, setOrders]           = useState([]);
  const [loading, setLoading]         = useState(true);
  const [search, setSearch]           = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('orders')
        .select('*, customers(name, email, country)')
        .order('created_at', { ascending: false });
      setOrders(data || []);
      setLoading(false);
    };
    fetch_();
  }, []);

  const filtered = orders.filter(o => {
    const name = o.customers?.name || '';
    const q = !search || (name + o.id + (o.customers?.country || '')).toLowerCase().includes(search.toLowerCase());
    const s = statusFilter === 'all' || o.status === statusFilter;
    return q && s;
  });

  const counts = Object.keys(STATUS_LABELS).reduce((acc, s) => {
    acc[s] = orders.filter(o => o.status === s).length;
    return acc;
  }, {});

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Orders</h2>
        <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Export</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10, marginBottom: 24 }}>
        {Object.entries(STATUS_LABELS).map(([key, label]) => (
          <div key={key} onClick={() => setStatusFilter(key === statusFilter ? 'all' : key)}
            style={{ background: '#fff', borderRadius: 8, padding: '12px 14px', textAlign: 'center', borderBottom: `3px solid ${statusStyle[key].color}`, cursor: 'pointer' }}>
            <p style={{ fontSize: 20, fontWeight: 700, color: statusStyle[key].color }}>{counts[key] || 0}</p>
            <p style={{ fontSize: 10, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by customer, order ID, country…"
          style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13, outline: 'none' }} />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }}>
          <option value="all">All Status</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        {loading ? <p style={{ padding: 32, textAlign: 'center', color: '#aaa' }}>Loading…</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#1a1a2e', color: '#fff' }}>
              <tr>
                {['Order ID', 'Customer', 'Country', 'Items', 'Total', 'Payment', 'Date', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => {
                const st = statusStyle[o.status] || { bg: '#f5f5f5', color: '#888' };
                return (
                  <tr key={o.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{o.order_number || o.id.slice(0, 8).toUpperCase()}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{o.customers?.name || '—'}</p>
                      <p style={{ fontSize: 11, color: '#999' }}>{o.customers?.email || ''}</p>
                    </td>
                    <td style={{ padding: '12px 14px', fontSize: 13 }}>{o.customers?.country || o.shipping_country || '—'}</td>
                    <td style={{ padding: '12px 14px', fontSize: 13, textAlign: 'center' }}>{o.item_count || '—'}</td>
                    <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${Number(o.total).toFixed(2)}</td>
                    <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{o.payment_method || '—'}</td>
                    <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{new Date(o.created_at).toLocaleDateString()}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, background: st.bg, color: st.color, padding: '3px 10px', borderRadius: 20 }}>
                        {STATUS_LABELS[o.status] || o.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <Link to={`/admin/orders/${o.id}`} style={{ background: '#FFD700', color: '#1a1a2e', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>View</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && <p style={{ textAlign: 'center', color: '#aaa', padding: 28, fontSize: 13 }}>No orders found.</p>}
      </div>
    </div>
  );
}
