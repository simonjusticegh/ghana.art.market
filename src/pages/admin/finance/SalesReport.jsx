import { useState } from 'react';
import { Link } from 'react-router-dom';

const SALES = [
  { id: 'ORD-1041', date: '2026-04-09', customer: 'James Fletcher', product: 'Kente Cloth Set', category: 'Textiles', qty: 1, unit: 560, total: 560, artisan: 'Kwame Asante', region: 'Ashanti', status: 'completed' },
  { id: 'ORD-1040', date: '2026-04-08', customer: 'Priya Mehta', product: 'Brass Figurine', category: 'Metalwork', qty: 1, unit: 530, total: 530, artisan: 'Kofi Mensah', region: 'Greater Accra', status: 'completed' },
  { id: 'ORD-1039', date: '2026-04-06', customer: 'Yuki Tanaka', product: 'Krobo Bead Necklace', category: 'Jewelry', qty: 2, unit: 87.5, total: 175, artisan: 'Abena Osei', region: 'Eastern', status: 'completed' },
  { id: 'ORD-1038', date: '2026-04-05', customer: 'Sarah Kofi', product: 'Adinkra Panel', category: 'Wood Carvings', qty: 1, unit: 85, total: 85, artisan: 'Yaw Darko', region: 'Brong-Ahafo', status: 'completed' },
  { id: 'ORD-1037', date: '2026-04-04', customer: 'Marco Rossi', product: 'Akuaba Doll', category: 'Wood Carvings', qty: 1, unit: 310, total: 310, artisan: 'Kwame Asante', region: 'Ashanti', status: 'pending' },
  { id: 'ORD-1036', date: '2026-04-03', customer: 'Elena Müller', product: 'Wax Print Fabric', category: 'Textiles', qty: 3, unit: 45, total: 135, artisan: 'Ama Boateng', region: 'Volta', status: 'completed' },
  { id: 'ORD-1035', date: '2026-04-01', customer: 'David Osei', product: 'Stools Set', category: 'Wood Carvings', qty: 1, unit: 420, total: 420, artisan: 'Yaw Darko', region: 'Brong-Ahafo', status: 'completed' },
  { id: 'ORD-1034', date: '2026-03-28', customer: 'Amina Bah', product: 'Baule Mask', category: 'Wood Carvings', qty: 1, unit: 195, total: 195, artisan: 'Kwame Asante', region: 'Ashanti', status: 'completed' },
  { id: 'ORD-1033', date: '2026-03-25', customer: 'James Fletcher', product: 'Talking Drum', category: 'Others', qty: 1, unit: 280, total: 280, artisan: 'Kofi Mensah', region: 'Greater Accra', status: 'completed' },
  { id: 'ORD-1032', date: '2026-03-22', customer: 'Priya Mehta', product: 'Kente Scarf', category: 'Textiles', qty: 2, unit: 95, total: 190, artisan: 'Ama Boateng', region: 'Volta', status: 'completed' },
];

const CATEGORIES = ['All', 'Wood Carvings', 'Textiles', 'Metalwork', 'Jewelry', 'Others'];

export default function SalesReport() {
  const [dateFrom, setDateFrom] = useState('2026-03-01');
  const [dateTo, setDateTo] = useState('2026-04-09');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = SALES.filter(s => {
    const d = s.date >= dateFrom && s.date <= dateTo;
    const c = category === 'All' || s.category === category;
    const q = !search || s.customer.toLowerCase().includes(search.toLowerCase()) || s.product.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    return d && c && q;
  });

  const totalRevenue = filtered.reduce((a, s) => a + s.total, 0);
  const totalQty = filtered.reduce((a, s) => a + s.qty, 0);
  const artisanPayout = Math.round(totalRevenue * 0.8);

  const byCategory = CATEGORIES.slice(1).map(cat => ({
    cat,
    total: filtered.filter(s => s.category === cat).reduce((a, s) => a + s.total, 0),
    count: filtered.filter(s => s.category === cat).length,
  })).sort((a, b) => b.total - a.total);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <Link to="/admin/finance" style={{ fontSize: 12, color: '#FFD700', textDecoration: 'none', fontWeight: 600 }}>← Finance Dashboard</Link>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>Sales Report</h2>
        </div>
        <button style={{ background: '#2b4a2b', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 20, marginBottom: 20, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>From</label>
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
            style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 13 }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>To</label>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
            style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 13 }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}
            style={{ border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 13 }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#888', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Search</label>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Order ID, customer, product…"
            style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 13, boxSizing: 'border-box' }} />
        </div>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, color: '#27ae60' },
          { label: 'Artisan Payouts (80%)', value: `$${artisanPayout.toLocaleString()}`, color: '#3498db' },
          { label: 'Total Orders', value: filtered.length, color: '#9b59b6' },
          { label: 'Units Sold', value: totalQty, color: '#f39c12' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 8, padding: '16px 20px', borderLeft: `4px solid ${color}` }}>
            <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Sales Table */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 20, overflowX: 'auto' }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Transactions ({filtered.length})</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 580 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                {['Order', 'Date', 'Customer', 'Product', 'Qty', 'Total', 'Status'].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid #f8f8f8' }}>
                  <td style={{ padding: '10px 10px', fontSize: 12, fontWeight: 600, color: '#1a1a2e' }}>{s.id}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#666' }}>{new Date(s.date).toLocaleDateString()}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12 }}>{s.customer}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, color: '#555' }}>{s.product}</td>
                  <td style={{ padding: '10px 10px', fontSize: 12, textAlign: 'center' }}>{s.qty}</td>
                  <td style={{ padding: '10px 10px', fontSize: 13, fontWeight: 700, color: '#27ae60' }}>${s.total}</td>
                  <td style={{ padding: '10px 10px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, background: s.status === 'completed' ? '#e8f5e9' : '#fff3e0', color: s.status === 'completed' ? '#2e7d32' : '#e65100', padding: '2px 8px', borderRadius: 20 }}>{s.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p style={{ textAlign: 'center', color: '#aaa', padding: 24, fontSize: 13 }}>No results found.</p>}
        </div>

        {/* Category Breakdown */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>By Category</h3>
          {byCategory.filter(b => b.total > 0).map(({ cat, total, count }) => (
            <div key={cat} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: '#555', fontWeight: 600 }}>{cat}</span>
                <span style={{ fontWeight: 700, color: '#27ae60' }}>${total.toLocaleString()}</span>
              </div>
              <div style={{ fontSize: 11, color: '#aaa', marginBottom: 4 }}>{count} order{count !== 1 ? 's' : ''}</div>
              <div style={{ height: 5, background: '#f0f0f0', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${Math.round((total / totalRevenue) * 100)}%`, background: '#2b4a2b', borderRadius: 3 }} />
              </div>
            </div>
          ))}

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #f0f0f0' }}>
            <h4 style={{ fontSize: 12, fontWeight: 700, color: '#888', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Top Artisans</h4>
            {['Kwame Asante', 'Kofi Mensah', 'Ama Boateng', 'Yaw Darko'].map((name, i) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 0', borderBottom: '1px solid #f5f5f5' }}>
                <span style={{ color: '#444' }}>{name}</span>
                <span style={{ fontWeight: 700, color: '#555' }}>{4 - i} orders</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
