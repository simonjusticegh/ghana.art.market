import { useState } from 'react';
import { Link } from 'react-router-dom';

const ORDERS = [
  { id: 'ORD-1041', customer: 'James Fletcher', email: 'j.fletcher@rogers.ca', country: 'Canada', items: 1, total: 560, payment: 'Credit Card', status: 'delivered', date: '2026-04-09' },
  { id: 'ORD-1040', customer: 'Priya Mehta', email: 'priya.m@outlook.com', country: 'United Kingdom', items: 1, total: 530, payment: 'PayPal', status: 'delivered', date: '2026-04-08' },
  { id: 'ORD-1039', customer: 'Yuki Tanaka', email: 'yuki.t@docomo.jp', country: 'Japan', items: 2, total: 175, payment: 'Credit Card', status: 'shipped', date: '2026-04-06' },
  { id: 'ORD-1038', customer: 'Sarah Kofi', email: 'sarah.kofi@gmail.com', country: 'United States', items: 1, total: 85, payment: 'Mobile Money', status: 'delivered', date: '2026-04-05' },
  { id: 'ORD-1037', customer: 'Marco Rossi', email: 'marco.rossi@mail.it', country: 'Italy', items: 1, total: 310, payment: 'Bank Transfer', status: 'processing', date: '2026-04-04' },
  { id: 'ORD-1036', customer: 'Elena Müller', email: 'elena.mueller@web.de', country: 'Germany', items: 3, total: 135, payment: 'Credit Card', status: 'shipped', date: '2026-04-03' },
  { id: 'ORD-1035', customer: 'David Osei', email: 'david.osei@yahoo.com', country: 'Ghana', items: 1, total: 420, payment: 'Mobile Money', status: 'out_for_delivery', date: '2026-04-01' },
  { id: 'ORD-1034', customer: 'Amina Bah', email: 'amina.bah@gmail.com', country: 'Senegal', items: 1, total: 195, payment: 'Bank Transfer', status: 'confirmed', date: '2026-03-28' },
  { id: 'ORD-1033', customer: 'James Fletcher', email: 'j.fletcher@rogers.ca', country: 'Canada', items: 1, total: 280, payment: 'Credit Card', status: 'delivered', date: '2026-03-25' },
  { id: 'ORD-1032', customer: 'Priya Mehta', email: 'priya.m@outlook.com', country: 'United Kingdom', items: 2, total: 190, payment: 'PayPal', status: 'delivered', date: '2026-03-22' },
];

const statusStyle = {
  confirmed: { bg: '#e3f2fd', color: '#1565c0' },
  processing: { bg: '#fff3e0', color: '#e65100' },
  shipped: { bg: '#ede7f6', color: '#4527a0' },
  out_for_delivery: { bg: '#e0f7fa', color: '#00695c' },
  delivered: { bg: '#e8f5e9', color: '#2e7d32' },
  cancelled: { bg: '#fdecea', color: '#c62828' },
};

const STATUS_LABELS = { confirmed: 'Confirmed', processing: 'Processing', shipped: 'Shipped', out_for_delivery: 'Out for Delivery', delivered: 'Delivered', cancelled: 'Cancelled' };

export default function OrdersList() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = ORDERS.filter(o => {
    const q = !search || (o.customer + o.id + o.country).toLowerCase().includes(search.toLowerCase());
    const s = statusFilter === 'all' || o.status === statusFilter;
    return q && s;
  });

  const counts = Object.keys(STATUS_LABELS).reduce((acc, s) => {
    acc[s] = ORDERS.filter(o => o.status === s).length;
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
          <div key={key} style={{ background: '#fff', borderRadius: 8, padding: '12px 14px', textAlign: 'center', borderBottom: `3px solid ${statusStyle[key].color}`, cursor: 'pointer' }} onClick={() => setStatusFilter(key === statusFilter ? 'all' : key)}>
            <p style={{ fontSize: 20, fontWeight: 700, color: statusStyle[key].color }}>{counts[key]}</p>
            <p style={{ fontSize: 10, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by customer, order ID, country…"
          style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }} />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }}>
          <option value="all">All Status</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#1a1a2e', color: '#fff' }}>
            <tr>
              {['Order ID', 'Customer', 'Country', 'Items', 'Total', 'Payment', 'Date', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => (
              <tr key={o.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{o.id}</td>
                <td style={{ padding: '12px 14px' }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{o.customer}</p>
                  <p style={{ fontSize: 11, color: '#999' }}>{o.email}</p>
                </td>
                <td style={{ padding: '12px 14px', fontSize: 13 }}>{o.country}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, textAlign: 'center' }}>{o.items}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${o.total}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{o.payment}</td>
                <td style={{ padding: '12px 14px', fontSize: 12, color: '#666' }}>{new Date(o.date).toLocaleDateString()}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: statusStyle[o.status].bg, color: statusStyle[o.status].color, padding: '3px 10px', borderRadius: 20 }}>{STATUS_LABELS[o.status]}</span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <Link to={`/admin/orders/${o.id}`} style={{ background: '#FFD700', color: '#1a1a2e', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ textAlign: 'center', color: '#aaa', padding: 28, fontSize: 13 }}>No orders found.</p>}
      </div>
    </div>
  );
}
