import { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_CUSTOMERS = [
  { _id: 'C001', name: 'Sarah Kofi', email: 'sarah.kofi@gmail.com', phone: '+1 555 234 5678', country: 'United States', totalOrders: 4, totalSpent: 620, lastOrder: '2026-04-08', status: 'active', joinedAt: '2024-11-01' },
  { _id: 'C002', name: 'Marco Rossi', email: 'marco.rossi@mail.it', phone: '+39 06 1234 5678', country: 'Italy', totalOrders: 2, totalSpent: 430, lastOrder: '2026-03-22', status: 'active', joinedAt: '2024-12-14' },
  { _id: 'C003', name: 'Priya Mehta', email: 'priya.m@outlook.com', phone: '+44 7911 123456', country: 'United Kingdom', totalOrders: 6, totalSpent: 1240, lastOrder: '2026-04-05', status: 'vip', joinedAt: '2024-10-03' },
  { _id: 'C004', name: 'David Osei', email: 'david.osei@yahoo.com', phone: '+233 24 456 7890', country: 'Ghana', totalOrders: 1, totalSpent: 75, lastOrder: '2026-02-14', status: 'active', joinedAt: '2025-01-20' },
  { _id: 'C005', name: 'Yuki Tanaka', email: 'yuki.t@docomo.jp', phone: '+81 3 1234 5678', country: 'Japan', totalOrders: 3, totalSpent: 890, lastOrder: '2026-03-30', status: 'active', joinedAt: '2025-02-08' },
  { _id: 'C006', name: 'Amina Bah', email: 'amina.bah@gmail.com', phone: '+221 77 123 4567', country: 'Senegal', totalOrders: 0, totalSpent: 0, lastOrder: null, status: 'inactive', joinedAt: '2025-03-01' },
  { _id: 'C007', name: 'James Fletcher', email: 'j.fletcher@rogers.ca', phone: '+1 416 555 9001', country: 'Canada', totalOrders: 8, totalSpent: 2350, lastOrder: '2026-04-09', status: 'vip', joinedAt: '2024-09-15' },
  { _id: 'C008', name: 'Elena Müller', email: 'elena.mueller@web.de', phone: '+49 30 12345678', country: 'Germany', totalOrders: 2, totalSpent: 310, lastOrder: '2026-03-10', status: 'active', joinedAt: '2025-01-05' },
];

const statusBadge = { active: { bg: '#e8f5e9', color: '#2e7d32' }, vip: { bg: '#fff8e1', color: '#f57f17' }, inactive: { bg: '#f5f5f5', color: '#757575' } };

export default function CustomersList() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = MOCK_CUSTOMERS.filter(c => {
    const matchSearch = (c.name + c.email + c.country).toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Customer Database</h2>
        <div style={{ display: 'flex', gap: 12 }}>
          <span style={{ background: '#f0f0f0', padding: '6px 12px', borderRadius: 3, fontSize: 13, color: '#555' }}>Total: {MOCK_CUSTOMERS.length}</span>
          <span style={{ background: '#fff8e1', padding: '6px 12px', borderRadius: 3, fontSize: 13, color: '#f57f17', fontWeight: 700 }}>VIP: {MOCK_CUSTOMERS.filter(c => c.status === 'vip').length}</span>
        </div>
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Customers', value: MOCK_CUSTOMERS.length, color: '#3498db' },
          { label: 'Active', value: MOCK_CUSTOMERS.filter(c => c.status === 'active').length, color: '#2ecc71' },
          { label: 'VIP Customers', value: MOCK_CUSTOMERS.filter(c => c.status === 'vip').length, color: '#f39c12' },
          { label: 'Avg. Order Value', value: '$' + Math.round(MOCK_CUSTOMERS.reduce((a, c) => a + c.totalSpent, 0) / MOCK_CUSTOMERS.filter(c => c.totalOrders > 0).length), color: '#9b59b6' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, country…"
          style={{ flex: 1, minWidth: 200, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }} />
        <select value={filter} onChange={e => setFilter(e.target.value)}
          style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="vip">VIP</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#1a1a2e', color: '#fff' }}>
            <tr>
              {['Customer', 'Country', 'Orders', 'Total Spent', 'Last Order', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c._id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{c.name.charAt(0)}</div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</p>
                      <p style={{ fontSize: 11, color: '#999' }}>{c.email}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', fontSize: 13 }}>{c.country}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600 }}>{c.totalOrders}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${c.totalSpent.toLocaleString()}</td>
                <td style={{ padding: '14px 16px', fontSize: 12, color: '#666' }}>{c.lastOrder ? new Date(c.lastOrder).toLocaleDateString() : 'Never'}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ background: statusBadge[c.status].bg, color: statusBadge[c.status].color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>{c.status}</span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <Link to={`/admin/crm/customers/${c._id}`} style={{ background: '#FFD700', color: '#1a1a2e', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ textAlign: 'center', padding: 32, color: '#999', fontSize: 14 }}>No customers found.</p>}
      </div>
    </div>
  );
}
