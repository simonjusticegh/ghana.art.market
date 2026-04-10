import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../../lib/supabase';

const statusBadge = {
  active:   { bg: '#e8f5e9', color: '#2e7d32' },
  vip:      { bg: '#fff8e1', color: '#f57f17' },
  inactive: { bg: '#f5f5f5', color: '#757575' },
};

export default function CustomersList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filter, setFilter]       = useState('all');

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('customers')
        .select('*, orders(total)')
        .order('created_at', { ascending: false });
      const enriched = (data || []).map(c => ({
        ...c,
        totalOrders: c.orders?.length || 0,
        totalSpent:  c.orders?.reduce((a, o) => a + Number(o.total || 0), 0) || 0,
      }));
      setCustomers(enriched);
      setLoading(false);
    };
    fetch_();
  }, []);

  const filtered = customers.filter(c => {
    const matchSearch = (c.name + c.email + (c.country || '')).toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || c.status === filter;
    return matchSearch && matchFilter;
  });

  const vipCount    = customers.filter(c => c.status === 'vip').length;
  const activeCount = customers.filter(c => c.status === 'active').length;
  const totalSpent  = customers.reduce((a, c) => a + c.totalSpent, 0);
  const spendingCustomers = customers.filter(c => c.totalOrders > 0);
  const avgOrder = spendingCustomers.length ? Math.round(totalSpent / spendingCustomers.length) : 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Customer Database</h2>
        <div style={{ display: 'flex', gap: 12 }}>
          <span style={{ background: '#f0f0f0', padding: '6px 12px', borderRadius: 3, fontSize: 13, color: '#555' }}>Total: {customers.length}</span>
          <span style={{ background: '#fff8e1', padding: '6px 12px', borderRadius: 3, fontSize: 13, color: '#f57f17', fontWeight: 700 }}>VIP: {vipCount}</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Customers', value: customers.length,  color: '#3498db' },
          { label: 'Active',          value: activeCount,        color: '#2ecc71' },
          { label: 'VIP Customers',   value: vipCount,           color: '#f39c12' },
          { label: 'Avg. Order Value',value: `$${avgOrder}`,     color: '#9b59b6' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, country…"
          style={{ flex: 1, minWidth: 200, border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13, outline: 'none' }} />
        <select value={filter} onChange={e => setFilter(e.target.value)}
          style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 12px', fontSize: 13 }}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="vip">VIP</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
        {loading ? <p style={{ padding: 32, textAlign: 'center', color: '#aaa' }}>Loading…</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#1a1a2e', color: '#fff' }}>
              <tr>
                {['Customer', 'Country', 'Orders', 'Total Spent', 'Joined', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const badge = statusBadge[c.status] || statusBadge.inactive;
                return (
                  <tr key={c.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2b4a2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                          {(c.name || 'G').charAt(0)}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</p>
                          <p style={{ fontSize: 11, color: '#999' }}>{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13 }}>{c.country || '—'}</td>
                    <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600 }}>{c.totalOrders}</td>
                    <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 700, color: '#2b4a2b' }}>${c.totalSpent.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px', fontSize: 12, color: '#666' }}>{c.created_at ? new Date(c.created_at).toLocaleDateString() : '—'}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: badge.bg, color: badge.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>{c.status || 'active'}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <Link to={`/admin/crm/customers/${c.id}`} style={{ background: '#FFD700', color: '#1a1a2e', padding: '5px 12px', borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>View</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && <p style={{ textAlign: 'center', padding: 32, color: '#999', fontSize: 14 }}>No customers found.</p>}
      </div>
    </div>
  );
}
